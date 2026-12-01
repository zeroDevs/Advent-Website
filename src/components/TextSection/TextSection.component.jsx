import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";

const useStyles = makeStyles(theme => ({
  informationSection: {
    margin: theme.spacing(4, 0),
    marginLeft: "auto",
    marginRight: "auto",
    width: "95%",
    [theme.breakpoints.up("sm")]: {
      width: "80%"
    },
    [theme.breakpoints.up("lg")]: {
      width: "60%"
    },
    "& > p": {
      ...theme.typography.body1,
      color: theme.palette.text.primary
    }
  },
  contents: {
    "& > h3": {
      marginTop: theme.spacing(3),
      marginBottom: theme.spacing(1),
      fontFamily: '"Fraunces", Georgia, serif',
      fontWeight: 560,
      color: "#f7f3e8"
    },
    "& > p": {
      color: "#c5d2c8",
      lineHeight: 1.7,
      marginBottom: theme.spacing(2),
      fontSize: "1.05rem"
    },
    "& > hr": {
      width: "30%",
      borderColor: "rgba(231, 176, 8, 0.35)"
    },
    "& a:link, a:visited": {
      color: "#e7b008"
    }
  }
}));

export default function TextSection(props) {
  const classes = useStyles();

  return (
    <>
      <div className={classes.informationSection}>
        <Typography
          align="center"
          color="textPrimary"
          variant="h3"
          gutterBottom
        >
          {props.title}
        </Typography>

        <div className={classes.contents}>{props.children}</div>
      </div>
    </>
  );
}
