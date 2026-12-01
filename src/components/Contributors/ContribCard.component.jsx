import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import SocialLinks from "./SocialLinks.component";
import { Avatar, Card, CardActions, CardHeader } from "@material-ui/core";

const useStyles = makeStyles(theme => ({
	card: {
		width: theme.spacing(40),
		padding: theme.spacing(2, 1, 1),
		margin: theme.spacing(1.25),
		background:
			"linear-gradient(180deg, rgba(20, 42, 32, 0.96), rgba(10, 24, 18, 0.96))"
	},
	avatar: {
		height: theme.spacing(30),
		width: theme.spacing(30),
		marginLeft: "auto",
		marginRight: "auto"
	},
	linksContainer: {
		flex: 1,
		display: "flex",
		justifyContent: "space-evenly"
	},
	textCenter: {
		textAlign: "center"
	}
}));

function ContribCard({ person }) {
	const classes = useStyles();
	const hasLinks = person && person.links && person.links.length > 0;

	return (
		<Card className={classes.card}>
			<CardHeader
				title={person.tag}
				subheader={person.name}
				classes={{ title: classes.textCenter, subheader: classes.textCenter }}
			/>
			<Avatar className={classes.avatar} src={person.avatarImage} />
			<CardActions disableSpacing>
				<div className={classes.linksContainer}>
					<SocialLinks links={hasLinks && person.links} />
				</div>
			</CardActions>
		</Card>
	);
}

export default React.memo(ContribCard);
