import http from "http";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRecord, listRecords, quote, updateRecord } from "./airtable.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
	const file = path.join(__dirname, "..", ".env");
	if (!fs.existsSync(file)) return;
	for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
		const index = trimmed.indexOf("=");
		const key = trimmed.slice(0, index).trim();
		const value = trimmed.slice(index + 1).trim();
		if (!process.env[key]) process.env[key] = value;
	}
}

loadEnv();

const PORT = Number(process.env.PORT || 4001);
const FRONTEND = (process.env.FRONTEND_URL || "http://localhost:3000").replace(/\/$/, "");
const YEAR = Number(process.env.YEAR || new Date().getUTCFullYear());

function estParts(date = new Date()) {
	const shifted = new Date(date.getTime() - 5 * 60 * 60 * 1000);
	return {
		year: shifted.getUTCFullYear(),
		month: shifted.getUTCMonth(),
		day: shifted.getUTCDate()
	};
}

function estDayNumber(date = new Date()) {
	const parts = estParts(date);
	if (parts.month !== 11) return 0;
	return parts.day;
}

function b64url(value) {
	return Buffer.from(value).toString("base64url");
}

function signJwt(payload) {
	const secret = process.env.JWT_SECRET || "dev-only-change-me";
	const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
	const body = b64url(JSON.stringify(payload));
	const signature = crypto.createHmac("sha256", secret).update(`${header}.${body}`).digest("base64url");
	return `${header}.${body}.${signature}`;
}

function readJwt(token) {
	if (!token) return null;
	const secret = process.env.JWT_SECRET || "dev-only-change-me";
	const [header, body, signature] = token.split(".");
	if (!header || !body || !signature) return null;
	const expected = crypto.createHmac("sha256", secret).update(`${header}.${body}`).digest("base64url");
	const left = Buffer.from(signature);
	const right = Buffer.from(expected);
	if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) return null;
	const payload = JSON.parse(Buffer.from(body, "base64url").toString());
	if (payload.exp && payload.exp < Date.now() / 1000) return null;
	return payload;
}

function userFromRequest(req) {
	const header = req.headers.authorization || "";
	const token = header.replace(/^Bearer\s+/i, "").trim();
	return readJwt(token)?.userProfile || null;
}

function toSolution(record) {
	const fields = record.fields || {};
	return {
		_id: record.id,
		userName: fields["Username"] || "",
		userid: fields["Discord ID"] || "",
		avatarUrl: fields["Avatar URL"] || "",
		dayNumber: fields["Day"] || 0,
		langName: fields["Language"] || "",
		url: fields["Solution URL"] || "",
		Time: fields["Submitted at"] || new Date(0).toISOString(),
		averageRating: Number(fields["Average rating"] || 0),
		year: fields["Year"] || YEAR,
		point: Number(fields["Points"] || 0),
		isZTM: Boolean(fields["ZTM member"])
	};
}

function votesOf(record) {
	try {
		const parsed = JSON.parse(record.fields?.Votes || "[]");
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}

function send(res, status, body) {
	const json = JSON.stringify(body);
	res.writeHead(status, {
		"Content-Type": "application/json",
		"Access-Control-Allow-Origin": FRONTEND,
		"Access-Control-Allow-Headers": "Content-Type, Authorization",
		"Access-Control-Allow-Methods": "GET, POST, OPTIONS"
	});
	res.end(json);
}

function redirect(res, location) {
	res.writeHead(302, { Location: location });
	res.end();
}

async function readBody(req) {
	const chunks = [];
	for await (const chunk of req) chunks.push(chunk);
	if (!chunks.length) return {};
	return JSON.parse(Buffer.concat(chunks).toString());
}

async function solutionsForYear(year) {
	const records = await listRecords(`{Year}=${Number(year)}`);
	return records.map(toSolution);
}

function usersFrom(solutions) {
	const byId = new Map();
	for (const solution of solutions) {
		const id = solution.userid || solution.userName;
		const current = byId.get(id) || {
			_id: id,
			username: solution.userName,
			avatarUrl: solution.avatarUrl,
			langArray: [],
			point: 0,
			isZTM: false
		};
		current.username = solution.userName || current.username;
		current.avatarUrl = solution.avatarUrl || current.avatarUrl;
		current.point += solution.point;
		current.isZTM = current.isZTM || solution.isZTM;
		if (solution.langName && !current.langArray.includes(solution.langName)) {
			current.langArray.push(solution.langName);
		}
		if (solution.Time > (current.Time || "")) current.Time = solution.Time;
		byId.set(id, current);
	}
	return [...byId.values()].sort((a, b) => b.point - a.point);
}

function pointsFor(existing, day) {
	const today = estDayNumber();
	const sameDay = existing.filter((row) => Number(row.dayNumber) === Number(day));
	if (sameDay.length === 0 && Number(day) === today) return 2;
	if (sameDay.length === 0 && Number(day) < today) return 1;
	return 0;
}

async function submit(req, res) {
	const profile = userFromRequest(req);
	if (!profile?.id) return send(res, 401, { isSuccessful: false, error: "Log in with Discord first." });
	const body = await readBody(req);
	const day = Number(body.date);
	const url = String(body.url || "").trim();
	const language = String(body.langName || "").trim();
	if (!day || day < 1 || day > 25) return send(res, 400, { isSuccessful: false, error: "Pick a day from 1 to 25." });
	if (!url || !language) return send(res, 400, { isSuccessful: false, error: "Language and solution URL are required." });

	const year = estParts().year;
	const mine = (await solutionsForYear(year)).filter((row) => String(row.userid) === String(profile.id));
	if (mine.some((row) => row.url === url)) {
		return send(res, 400, { isSuccessful: false, error: "That URL has already been submitted." });
	}
	const sameLanguage = mine.find((row) => Number(row.dayNumber) === day && row.langName === language);
	if (sameLanguage) {
		return send(res, 400, { isSuccessful: false, error: "You already submitted this language for that day." });
	}
	const awarded = pointsFor(mine, day);
	const username = body.userName || `${profile.username}#${profile.discriminator || "0"}`;
	await createRecord({
		"Discord ID": String(profile.id),
		Username: username,
		"Avatar URL": body.avatarUrl || "",
		"ZTM member": Boolean(profile.isZtm),
		Day: day,
		Year: year,
		Language: language,
		"Solution URL": url,
		"Submitted at": new Date().toISOString(),
		Points: awarded,
		"Average rating": 0,
		Votes: "[]"
	});
	return send(res, 200, { isSuccessful: true });
}

async function vote(req, res) {
	const profile = userFromRequest(req);
	if (!profile?.id) return send(res, 401, { isSuccessful: false, error: "Log in to rate a solution." });
	const body = await readBody(req);
	const score = Number(body.ratingScore);
	if (!body.solutionId || !(score >= 0.5 && score <= 5)) {
		return send(res, 400, { isSuccessful: false, error: "Rating must be between 0.5 and 5." });
	}
	const records = await listRecords(`RECORD_ID()='${quote(body.solutionId)}'`);
	const record = records[0];
	if (!record) return send(res, 404, { isSuccessful: false, error: "Solution not found." });
	if (String(record.fields["Discord ID"]) === String(profile.id)) {
		return send(res, 400, { isSuccessful: false, error: "You can't rate your own solution." });
	}
	const votes = votesOf(record).filter((vote) => String(vote.userId) !== String(profile.id));
	votes.push({ userId: String(profile.id), score });
	const average = votes.reduce((sum, vote) => sum + Number(vote.score), 0) / votes.length;
	await updateRecord(record.id, {
		Votes: JSON.stringify(votes),
		"Average rating": Math.round(average * 10) / 10
	});
	return send(res, 200, { isSuccessful: true });
}

async function callback(req, res, url) {
	const code = url.searchParams.get("code");
	const location = url.searchParams.get("state") || "/";
	if (!code) return redirect(res, FRONTEND);
	const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({
			client_id: process.env.DISCORD_CLIENT_ID,
			client_secret: process.env.DISCORD_CLIENT_SECRET,
			grant_type: "authorization_code",
			code,
			redirect_uri: process.env.DISCORD_REDIRECT_URI
		})
	});
	const token = await tokenResponse.json();
	if (!token.access_token) return redirect(res, FRONTEND);
	const meResponse = await fetch("https://discord.com/api/users/@me", {
		headers: { Authorization: `Bearer ${token.access_token}` }
	});
	const me = await meResponse.json();
	let isZtm = false;
	if (process.env.ZTM_GUILD_ID) {
		const guildsResponse = await fetch("https://discord.com/api/users/@me/guilds", {
			headers: { Authorization: `Bearer ${token.access_token}` }
		});
		const guilds = await guildsResponse.json();
		isZtm = Array.isArray(guilds) && guilds.some((guild) => guild.id === process.env.ZTM_GUILD_ID);
	}
	const jwt = signJwt({
		exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30,
		userProfile: {
			id: me.id,
			username: me.username,
			discriminator: me.discriminator || "0",
			avatar: me.avatar,
			isZtm
		}
	});
	const next = new URL(location, FRONTEND);
	next.searchParams.set("token", jwt);
	redirect(res, next.toString());
}

const server = http.createServer(async (req, res) => {
	if (req.method === "OPTIONS") return send(res, 204, {});
	const url = new URL(req.url, `http://${req.headers.host}`);
	try {
		if (req.method === "GET" && url.pathname === "/api/login") {
			const clientId = process.env.DISCORD_CLIENT_ID;
			const redirectUri = process.env.DISCORD_REDIRECT_URI;
			if (!clientId || !redirectUri) return redirect(res, `${FRONTEND}/?login=missing-discord-env`);
			const discord = new URL("https://discord.com/api/oauth2/authorize");
			discord.searchParams.set("client_id", clientId);
			discord.searchParams.set("redirect_uri", redirectUri);
			discord.searchParams.set("response_type", "code");
			discord.searchParams.set("scope", "identify guilds");
			discord.searchParams.set("state", url.searchParams.get("location") || "/");
			return redirect(res, discord.toString());
		}
		if (req.method === "GET" && url.pathname === "/api/callback") return callback(req, res, url);
		if (req.method === "GET" && url.pathname === "/solutions") {
			return send(res, 200, await solutionsForYear(YEAR));
		}
		if (req.method === "GET" && url.pathname === "/users") {
			return send(res, 200, usersFrom(await solutionsForYear(YEAR)));
		}
		if (req.method === "GET" && url.pathname === "/stats") {
			const solutions = await solutionsForYear(YEAR);
			const today = estParts();
			return send(res, 200, {
				totalSolutions: solutions.length,
				todaysSolutions: solutions.filter((row) => {
					const submitted = estParts(new Date(row.Time));
					return submitted.year === today.year && submitted.month === today.month && submitted.day === today.day;
				}).length,
				totalUsers: usersFrom(solutions).length
			});
		}
		if (req.method === "GET" && url.pathname === "/solutions/recent") {
			const qty = Number(url.searchParams.get("qty") || 6);
			const solutions = (await solutionsForYear(YEAR)).sort((a, b) => (a.Time < b.Time ? 1 : -1));
			return send(res, 200, solutions.slice(0, qty));
		}
		if (req.method === "GET" && url.pathname === "/solutions/top") {
			const qty = Number(url.searchParams.get("qty") || 6);
			const solutions = (await solutionsForYear(YEAR)).sort((a, b) => b.averageRating - a.averageRating);
			return send(res, 200, solutions.slice(0, qty));
		}
		const archive = url.pathname.match(/^\/archive\/(\d{4})$/);
		if (req.method === "GET" && archive) {
			const year = Number(archive[1]);
			const solutions = await solutionsForYear(year);
			if (year === 2018) return send(res, 200, { solutions, users: usersFrom(solutions) });
			return send(res, 200, solutions);
		}
		if (req.method === "POST" && url.pathname === "/api/submit") return submit(req, res);
		if (req.method === "POST" && url.pathname === "/solutions/vote") return vote(req, res);
		return send(res, 404, { error: "Not found" });
	} catch (error) {
		return send(res, 500, { isSuccessful: false, error: error.message });
	}
});

server.listen(PORT, () => {
	console.log(`Airtable API listening on http://localhost:${PORT}`);
});
