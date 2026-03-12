

import { makeStyles } from "@mui/styles";

export default makeStyles(() => ({
  container: {
    padding: "25px",
  },

  loading: {
    height: "600px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  filters: {
    marginTop: "20px",
    marginBottom: "20px",
  },

  list: {
    height: "75vh",
    overflow: "auto",
  },
}));