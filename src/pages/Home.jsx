import React from "react";
import moment from "moment";

import * as qs from "query-string";
import { Link } from "react-router-dom";
import { makeStyles } from "@material-ui/core/styles";
import { useMediaQuery, useTheme } from "@material-ui/core";
import Button from "@material-ui/core/Button";

import HeroSection from "../components/HeroSection/HeroSection.component";
import MetaTags from "../components/MetaTags/MetaTags.component";
import HiglightsSection from "../components/HighlightsSection/HightlightSection.component";

import GlobalStats from "../components/GlobalStats/global-stats.component";

const useStyles = makeStyles((theme) => ({
	root: {},
	hero: ({ isMobile }) => ({
		minHeight: isMobile ? "auto" : "calc(100vh - 64px)",
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		alignItems: "stretch",
		padding: theme.spacing(isMobile ? 4 : 6, 2, 3),
		boxSizing: "border-box"
	}),
	welcomeMessage: {
		width: "min(760px, 100%)",
		margin: "0 auto",
		textAlign: "center",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		flexDirection: "column",
		padding: theme.spacing(4, 3),
		borderRadius: 28,
		background: "rgba(7, 18, 14, 0.58)",
		border: "1px solid rgba(231, 176, 8, 0.32)",
		boxShadow: "0 24px 70px rgba(0, 0, 0, 0.35)",
		backdropFilter: "blur(10px)"
	},
	kicker: {
		fontSize: "0.78rem",
		letterSpacing: "0.28em",
		textTransform: "uppercase",
		color: "#e7b008",
		marginBottom: theme.spacing(1.5)
	},
	title: ({ isMobile }) => ({
		fontFamily: '"Fraunces", Georgia, serif',
		fontWeight: 560,
		fontSize: isMobile ? "2.5rem" : "4.4rem",
		lineHeight: 0.98,
		color: "#f7f3e8"
	}),
	year: {
		color: "#e7b008",
		fontStyle: "italic"
	},
	tagline: {
		marginTop: theme.spacing(2),
		maxWidth: 460,
		color: "rgba(247, 243, 232, 0.84)",
		fontSize: "1.05rem",
		lineHeight: 1.5
	},
	buttonRow: {
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "center",
		marginTop: theme.spacing(3),
		"& > *": {
			margin: theme.spacing(0.5)
		}
	},
	stats: {
		alignSelf: "stretch",
		width: "100%",
		marginTop: theme.spacing(4)
	}
}));

function Home({ location: { search } }) {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("xs"));
	const classes = useStyles({ isMobile });
	const year = qs.parse(search).year;
	const param = year ? `?year=${year}` : "";
	const currentYear = moment().format("YYYY");

	return (
		<>
			<MetaTags />
			<HeroSection className={classes.hero}>
				<div className={classes.welcomeMessage}>
					<div className={classes.kicker}>Zero to Mastery</div>
					<div className={classes.title}>
						Advent of Code{" "}
						<span className={classes.year}>{year || currentYear}</span>
					</div>
					<div className={classes.tagline}>
						A gathering place for community solutions, favourite write-ups,
						and the December leaderboard.
					</div>
					<div className={classes.buttonRow}>
						<Button
							variant="contained"
							color="secondary"
							size="large"
							to={`/about${param}`}
							component={Link}
						>
							About
						</Button>
						<Button
							variant="contained"
							color="primary"
							size="large"
							to={`/solutions${param}`}
							component={Link}
						>
							Solutions
						</Button>
					</div>
				</div>
				<GlobalStats className={classes.stats}></GlobalStats>
			</HeroSection>

			<HiglightsSection />
		</>
	);
}

export default Home;
