import { makeStyles } from "@material-ui/styles";

export const useStyles = makeStyles(theme => ({
	clearLink: {
		textDecoration: "none",
		color: theme.palette.text.primary
	},
	logo: ({ isMobile }) => ({
		marginRight: `${isMobile ? "0px" : "auto"}`,
		fontFamily: '"Kaushan Script", cursive',
		color: "#f7f3e8",
		textShadow: "0 2px 16px rgba(231, 176, 8, 0.25)"
	})
}));
