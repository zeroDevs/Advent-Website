const API = "https://api.airtable.com/v0";

function required(name) {
	const value = process.env[name];
	if (!value) throw new Error(`Missing ${name}`);
	return value;
}

function tableUrl() {
	const base = required("AIRTABLE_BASE_ID");
	const table = process.env.AIRTABLE_TABLE || "Solutions";
	return `${API}/${base}/${encodeURIComponent(table)}`;
}

async function airtable(path, options = {}) {
	const response = await fetch(path, {
		...options,
		headers: {
			Authorization: `Bearer ${required("AIRTABLE_TOKEN")}`,
			"Content-Type": "application/json",
			...(options.headers || {})
		}
	});
	const body = await response.json().catch(() => ({}));
	if (!response.ok) {
		const message = body.error?.message || response.statusText;
		throw new Error(message);
	}
	return body;
}

export async function listRecords(formula) {
	const records = [];
	let offset;
	do {
		const url = new URL(tableUrl());
		url.searchParams.set("pageSize", "100");
		if (formula) url.searchParams.set("filterByFormula", formula);
		if (offset) url.searchParams.set("offset", offset);
		const page = await airtable(url);
		records.push(...page.records);
		offset = page.offset;
	} while (offset);
	return records;
}

export async function createRecord(fields) {
	const body = await airtable(tableUrl(), {
		method: "POST",
		body: JSON.stringify({ records: [{ fields }] })
	});
	return body.records[0];
}

export async function updateRecord(id, fields) {
	const body = await airtable(tableUrl(), {
		method: "PATCH",
		body: JSON.stringify({ records: [{ id, fields }] })
	});
	return body.records[0];
}

export function quote(value) {
	return String(value).replace(/'/g, "\\'");
}
