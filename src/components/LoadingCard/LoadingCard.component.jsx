import React from "react";
import makeStyles from "@material-ui/core/styles/makeStyles";
import { CircularProgress } from "@material-ui/core";

const useStyles = makeStyles(theme => ({
	Container: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		margin: "auto",
		minHeight: "80vh"
	},
	Content: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		background: "rgba(16, 33, 26, 0.92)",
		padding: theme.spacing(6, 8),
		borderRadius: 24,
		border: "1px solid rgba(231, 176, 8, 0.22)",
		boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
		textAlign: "center",
		[theme.breakpoints.down("xs")]: {
			padding: theme.spacing(4, 3)
		}
	},
	CircularProgress: {
		margin: "auto"
	}
}));

function LoadingCard(props) {
	const classes = useStyles();
	return (
		<div className={classes.Container}>
			<div className={classes.Content}>
				<CircularProgress
					className={classes.CircularProgress}
					thickness={5}
					size={75}
				/>
				<h2>{props.children}</h2>
			</div>
		</div>
	);
}

export default LoadingCard;
