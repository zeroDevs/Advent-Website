import React from "react";
import moment from "moment";

import makeStyles from "@material-ui/core/styles/makeStyles";
import { Typography } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
	Container: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		margin: "auto",
		minHeight: "50vh"
	},
	Content: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		textAlign: "center",
		background: "rgba(16, 33, 26, 0.92)",
		padding: theme.spacing(6, 8),
		borderRadius: 24,
		border: "1px solid rgba(231, 176, 8, 0.22)",
		boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
		[theme.breakpoints.down("xs")]: {
			padding: theme.spacing(4, 3),
			margin: theme.spacing(0, 2)
		}
	},
	CircularProgress: {
		margin: "auto"
	},
	year: {
		color: "#e7b008",
		fontFamily: '"Fraunces", Georgia, serif',
		fontWeight: 560,
		marginTop: theme.spacing(1)
	}
}));

function NothingToSee({ year }) {
	const classes = useStyles();
	const currentYear = moment().format("YYYY");
	const aocYear = year || currentYear;
	return (
		<div className={classes.Container}>
			<div className={classes.Content}>
				<Typography variant="h3" color="textPrimary">
					Results Not Found!{" "}
					<span role="img" aria-label="Sad emoji">
						😥
					</span>
				</Typography>

				<Typography variant="h5" color="textSecondary">
					Unfortunately there are no results to show for <br />
				</Typography>
				<Typography className={classes.year} variant="h5">
					Advent of Code {aocYear}
				</Typography>
			</div>
		</div>
	);
}

export default NothingToSee;
