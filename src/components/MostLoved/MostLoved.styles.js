import { makeStyles } from "@material-ui/styles";

export const useStyles = makeStyles(theme => ({
	mostRecentContainer: {
		padding: "50px 0",
		display: "flex",
		flexDirection: "column",
		textAlign: "center",
		background:
			"linear-gradient(180deg, rgba(16, 40, 28, 0.72), rgba(7, 17, 14, 0))"
	},
	solutionsContainer: {
		marginTop: "50px",
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "space-evenly"
	}
}));
