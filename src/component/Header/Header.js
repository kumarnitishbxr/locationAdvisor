
import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import useStyles from "./styles";

const Header = () => {
  const classes = useStyles();

  return (
    <AppBar position="static">
      <Toolbar className={classes.toolbar}>
        <Typography variant="h5" className={classes.title}>
          Travel Advisor
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;