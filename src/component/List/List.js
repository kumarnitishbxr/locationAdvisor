

import React, { useState, useEffect, createRef } from "react";
import {
  CircularProgress,
  Grid,
  Typography,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
} from "@mui/material";

import PlaceDetails from "../PlaceDetail/PlaceDetails";
import useStyles from "./styles";

const List = ({
  places = [],
  type,
  setType,
  rating,
  setRating,
  childClicked,
  isLoading,
}) => {
  const classes = useStyles();
  const [elRefs, setElRefs] = useState([]);

  useEffect(() => {
    setElRefs((refs) =>
      Array(places.length)
        .fill()
        .map((_, i) => refs[i] || createRef())
    );
  }, [places]);

  return (
    <div className={classes.container}>
      <Typography variant="h4" gutterBottom>
        Food & Dining around you
      </Typography>

      {/* Loading */}
      {isLoading ? (
        <div className={classes.loading}>
          <CircularProgress size={60} />
        </div>
      ) : (
        <>
          {/* Filters Row */}
          <Grid container spacing={2} className={classes.filters}>
            {/* Type Filter */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel id="type-label">Type</InputLabel>
                <Select
                  labelId="type-label"
                  id="type"
                  value={type}
                  label="Type"
                  onChange={(e) => setType(e.target.value)}
                >
                  <MenuItem value="restaurants">Restaurants</MenuItem>
                  <MenuItem value="hotels">Hotels</MenuItem>
                  <MenuItem value="attractions">Attractions</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Rating Filter */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel id="rating-label">Rating</InputLabel>
                <Select
                  labelId="rating-label"
                  id="rating"
                  value={rating}
                  label="Rating"
                  onChange={(e) => setRating(e.target.value)}
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="3">Above 3.0</MenuItem>
                  <MenuItem value="4">Above 4.0</MenuItem>
                  <MenuItem value="4.5">Above 4.5</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Places List */}
          <Grid container spacing={3} className={classes.list}>
            {places?.map((place, i) => (
              <Grid
                item
                xs={12}
                key={place.location_id || i}
                ref={elRefs[i]}
              >
                <PlaceDetails
                  place={place}
                  selected={Number(childClicked) === i}
                  refProp={elRefs[i]}
                />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </div>
  );
};

export default List;