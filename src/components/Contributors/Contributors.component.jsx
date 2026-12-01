import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";

import ContribCard from "./ContribCard.component";
import data from "./contributors.json";

const useStyles = makeStyles(theme => ({
	contributorsContainer: {
		background:
			"linear-gradient(180deg, rgba(16, 40, 28, 0.9), rgba(7, 17, 14, 0.2))",
		padding: theme.spacing(6, 0),
		borderTop: "1px solid rgba(231, 176, 8, 0.16)",
		borderBottom: "1px solid rgba(231, 176, 8, 0.16)"
	},
	cardContainer: {
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "center",
		margin: theme.spacing(4, 0),
		marginLeft: "auto",
		marginRight: "auto",
		width: "95%",
		[theme.breakpoints.up("sm")]: {
			width: "80%"
		},
		[theme.breakpoints.up("md")]: {
			width: "95%"
		},
		[theme.breakpoints.up("lg")]: {
			width: "90%"
		},
		[theme.breakpoints.up("xl")]: {
			width: "70%"
		}
	}
}));

function Contributors(props) {
	const classes = useStyles();

	return (
		<>
			<div className={classes.contributorsContainer}>
				<Typography
					align="center"
					color="textPrimary"
					variant="h3"
					gutterBottom
				>
					Contributors
				</Typography>
				<div className={classes.cardContainer}>
					{data.map(person => (
						<ContribCard key={person.name} person={person} />
					))}
				</div>
			</div>
		</>
	);
}

export default React.memo(Contributors);
