import React from "react";
import { ThemeProvider, createMuiTheme } from "@material-ui/core/styles";

const night = "#07110e";
const pine = "#10211a";
const gold = "#e7b008";
const aurora = "#3ecf8e";
const cream = "#f7f3e8";

const theme = createMuiTheme({
	palette: {
		type: "dark",
		primary: {
			main: gold,
			contrastText: "#1c1604"
		},
		secondary: {
			main: aurora,
			contrastText: "#042116"
		},
		background: {
			default: night,
			paper: pine
		},
		text: {
			primary: cream,
			secondary: "#c5d2c8"
		}
	},
	typography: {
		fontFamily: '"Outfit", "Helvetica", "Arial", sans-serif',
		h3: {
			fontFamily: '"Fraunces", "Georgia", serif',
			fontWeight: 560,
			letterSpacing: "-0.03em"
		},
		h4: {
			fontFamily: '"Fraunces", "Georgia", serif',
			fontWeight: 560
		},
		h5: {
			fontFamily: '"Fraunces", "Georgia", serif',
			fontWeight: 560
		},
		h6: {
			fontFamily: '"Fraunces", "Georgia", serif',
			fontWeight: 560
		},
		button: {
			fontFamily: '"Outfit", "Helvetica", "Arial", sans-serif',
			fontWeight: 650,
			letterSpacing: "0.04em"
		}
	},
	shape: {
		borderRadius: 16
	},
	overrides: {
		MuiCssBaseline: {
			"@global": {
				body: {
					backgroundColor: night,
					backgroundImage: [
						"radial-gradient(circle at 12% 16%, rgba(231,176,8,0.09), transparent 26%)",
						"radial-gradient(circle at 86% 6%, rgba(62,207,142,0.09), transparent 24%)",
						"radial-gradient(circle at 74% 86%, rgba(231,176,8,0.05), transparent 28%)",
						"linear-gradient(180deg, #07110e 0%, #0c1a14 100%)"
					].join(","),
					backgroundAttachment: "fixed"
				},
				"::selection": {
					background: "rgba(231, 176, 8, 0.35)",
					color: cream
				}
			}
		},
		MuiAppBar: {
			colorPrimary: {
				backgroundColor: "rgba(7, 17, 14, 0.78)",
				backdropFilter: "blur(16px)",
				boxShadow: "none",
				borderBottom: "1px solid rgba(231, 176, 8, 0.2)"
			}
		},
		MuiDrawer: {
			paper: {
				backgroundColor: "#0c1a14",
				borderLeft: "1px solid rgba(231, 176, 8, 0.18)"
			}
		},
		MuiCard: {
			root: {
				background:
					"linear-gradient(180deg, rgba(20, 42, 32, 0.96), rgba(10, 24, 18, 0.96))",
				border: "1px solid rgba(231, 176, 8, 0.16)",
				boxShadow: "0 16px 40px rgba(0, 0, 0, 0.32)",
				transition: "transform 180ms ease, box-shadow 180ms ease",
				"&:hover": {
					transform: "translateY(-4px)",
					boxShadow: "0 22px 48px rgba(0, 0, 0, 0.42)"
				}
			}
		},
		MuiButton: {
			contained: {
				boxShadow: "none",
				"&:hover": {
					boxShadow: "0 8px 20px rgba(0, 0, 0, 0.28)"
				}
			},
			outlined: {
				borderColor: "rgba(231, 176, 8, 0.45)"
			}
		},
		MuiPaper: {
			rounded: {
				borderRadius: 16
			}
		}
	}
});

function ThemeWrapper({ children }) {
	return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

export default ThemeWrapper;
