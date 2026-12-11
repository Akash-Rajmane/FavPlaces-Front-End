import React, { useContext } from "react";
import Card from "../../shared/components/UIElements/Card";
import PlaceItem from "./PlaceItem";
import Button from "../../shared/components/FormElements/Button";
import { AuthContext } from "../../shared/context/auth-context";
import Masonry from "react-masonry-css";
import "./PlaceList.css";

const PlaceList = (props) => {
  const auth = useContext(AuthContext);

  if (props.items.length === 0) {
    const isOwnPlaces = auth.isLoggedIn && auth.userId === props.userId;
    return (
      <div className="place-list center">
        <Card style={{ padding: "2rem", textAlign: "center" }}>
          <h2>
            {isOwnPlaces
              ? "You haven't shared any places yet."
              : "This traveler hasn't shared any places yet."}
          </h2>
          {isOwnPlaces ? (
            <Button to="/places/new">Share Your First Place</Button>
          ) : (
            <Button to="/users">Browse Travelers</Button>
          )}
        </Card>
      </div>
    );
  }

  const breakpointColumnsObj = {
    default: 3,
    1024: 3,
    768: 2,
    500: 1
  };

  return (
    <Masonry
      breakpointCols={breakpointColumnsObj}
      className="place-list-masonry"
      columnClassName="place-list-masonry_column"
    >
      {props.items.map((place, index) => (
        <PlaceItem
          key={place._id}
          id={place._id}
          image={place.image}
          title={place.title}
          creatorId={place.creator}
          index={index}
        />
      ))}
    </Masonry>
  );
};

export default PlaceList;
