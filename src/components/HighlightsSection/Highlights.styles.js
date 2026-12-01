import React from "react";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Radio from "@material-ui/core/Radio";

export const useStyles = makeStyles(theme => ({
	title: {
		padding: "72px 16px 12px",
		textAlign: "center",
		color: "#f7f3e8"
	},
	radio: {
		display: "flex",
		justifyContent: "center",
		color: "#f7f3e8"
	},
	solutionsContainer: {
		marginTop: theme.spacing(4),
		marginBottom: theme.spacing(10)
	}
}));

export const PinkRadio = withStyles({
	root: {
		color: "#e7b008",
		marginLeft: "5px",
		"&$checked": {
			color: "#e7b008"
		}
	},
	checked: {}
})(props => <Radio color="default" {...props} />);

export const BlueRadio = withStyles({
	root: {
		color: "#3ecf8e",
		marginRight: "5px",
		"&$checked": {
			color: "#3ecf8e"
		}
	},
	checked: {}
})(props => <Radio color="default" {...props} />);
