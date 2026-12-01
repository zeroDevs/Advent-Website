import React from "react";
import makeStyles from "@material-ui/core/styles/makeStyles";

import useStats from "../../hooks/useStats";
import languages from "../../configs/languages.json";

import { FileCodeOutline, CalendarMonth, AccountGroup } from "mdi-material-ui";
import CodeIcon from "@material-ui/icons/Code";
import StarsIcon from "@material-ui/icons/Stars";
import AcUnitIcon from "@material-ui/icons/AcUnit";
import { CircularProgress } from "@material-ui/core";
import CountUp from "react-countup";

const languageCount = Object.keys(languages).length;

const adventSnapshot = (date = new Date()) => {
	const month = date.getMonth();
	const day = date.getDate();

	if (month === 11 && day <= 25) {
		return { value: day, label: "Puzzle Day", hint: "of 25" };
	}

	if (month === 11) {
		return { value: 25, label: "Puzzles Wrapped", hint: "season complete" };
	}

	const targetYear = month < 11 ? date.getFullYear() : date.getFullYear() + 1;
	const target = new Date(targetYear, 11, 1);
	const daysUntil = Math.max(
		1,
		Math.ceil((target.getTime() - date.getTime()) / 86400000)
	);

	return { value: daysUntil, label: "Days Until Advent", hint: "1 December" };
};

const useStyles = makeStyles(theme => ({
	root: {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(148px, 1fr))",
		gap: theme.spacing(1.5),
		width: "100%",
		maxWidth: 1080,
		margin: "0 auto",
		padding: theme.spacing(0, 1),
		boxSizing: "border-box"
	},
	stat: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		minWidth: 0,
		padding: theme.spacing(2, 1.25, 1.5),
		borderRadius: 20,
		background: "rgba(7, 18, 14, 0.62)",
		border: "1px solid rgba(231, 176, 8, 0.22)",
		boxShadow: "0 12px 30px rgba(0, 0, 0, 0.22)",
		backdropFilter: "blur(8px)"
	},
	icon: {
		fontSize: "2rem",
		color: "rgba(231, 176, 8, 0.85)",
		marginBottom: theme.spacing(0.5)
	},
	number: {
		fontFamily: '"Fraunces", Georgia, serif',
		fontSize: "2rem",
		lineHeight: 1.1,
		color: theme.palette.secondary.main
	},
	text: {
		marginTop: theme.spacing(0.5),
		fontSize: "0.92rem",
		letterSpacing: "0.02em",
		color: "rgba(247, 243, 232, 0.84)",
		textAlign: "center"
	},
	hint: {
		marginTop: 2,
		fontSize: "0.68rem",
		letterSpacing: "0.06em",
		textTransform: "uppercase",
		textAlign: "center",
		color: "rgba(231, 176, 8, 0.8)"
	}
}));

const GlobalStatsComponent = ({ className }) => {
	const classes = useStyles();
	// eslint-disable-next-line no-unused-vars
	const { stats, updateStats, isLoading } = useStats();
	const puzzle = adventSnapshot();
	const perStudent = stats.totalUsers
		? Number((stats.totalSolutions / stats.totalUsers).toFixed(1))
		: 0;

	return (
		<div className={`${classes.root} ${className || ""}`}>
			<Stat
				classes={classes}
				icon={<FileCodeOutline className={classes.icon} />}
				value={stats.totalSolutions}
				isLoading={isLoading}
				label="Total Submissions"
			/>
			<Stat
				classes={classes}
				icon={<CalendarMonth className={classes.icon} />}
				value={stats.todaysSolutions}
				isLoading={isLoading}
				label={`${new Date(new Date().setMonth(11)).toLocaleDateString(
					undefined,
					{
						month: "short",
						day: "numeric"
					}
				)} Submissions`}
			/>
			<Stat
				classes={classes}
				icon={<AccountGroup className={classes.icon} />}
				value={stats.totalUsers}
				isLoading={isLoading}
				label="Total Students"
			/>
			<Stat
				classes={classes}
				icon={<StarsIcon className={classes.icon} />}
				value={perStudent}
				isLoading={isLoading}
				decimals={1}
				label="Per Student"
				hint="average submissions"
			/>
			<Stat
				classes={classes}
				icon={<CodeIcon className={classes.icon} />}
				value={languageCount}
				label="Languages"
				hint="welcome here"
			/>
			<Stat
				classes={classes}
				icon={<AcUnitIcon className={classes.icon} />}
				value={puzzle.value}
				label={puzzle.label}
				hint={puzzle.hint}
			/>
		</div>
	);
};

const Stat = ({ classes, icon, value, isLoading, label, hint, decimals = 0 }) => (
	<div className={classes.stat}>
		{icon}
		<WaitingNum
			isLoading={isLoading}
			className={classes.number}
			decimals={decimals}
		>
			{value}
		</WaitingNum>
		<div className={classes.text}>{label}</div>
		{hint ? <div className={classes.hint}>{hint}</div> : null}
	</div>
);

const WaitingNum = ({ isLoading, children: num, className, decimals = 0 }) => (
	<div className={className}>
		{isLoading ? (
			<CircularProgress color="secondary" size={25} />
		) : (
			<CountUp
				start={0}
				end={Number(num) || 0}
				duration={2.4}
				decimals={decimals}
			/>
		)}
	</div>
);

export default GlobalStatsComponent;
