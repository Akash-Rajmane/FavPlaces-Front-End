import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";

import PlaceList from "../components/PlaceList";
import Button from "../../shared/components/FormElements/Button";
import ErrorModal from "../../shared/components/UIElements/ErrorModal";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner";
import useHttpClient from "../../shared/hooks/http-hook";

const PLACES_PAGE_LIMIT = 12;

const UserPlaces = () => {
  const [loadedPlaces, setLoadedPlaces] = useState();
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const userId = useParams().userId;

  const fetchPlaces = useCallback(
    async (targetPage = 1, append = false) => {
      try {
        const responseData = await sendRequest(
          `${process.env.REACT_APP_BACKEND_URL}/places/user/${userId}?page=${targetPage}&limit=${PLACES_PAGE_LIMIT}`,
        );
        const incoming = responseData?.places || [];
        setLoadedPlaces((prev) =>
          append && Array.isArray(prev) ? [...prev, ...incoming] : incoming,
        );
        setPage(targetPage);
        setHasMore(Boolean(responseData?.pagination?.hasMore));
      } catch (err) {}
    },
    [sendRequest, userId],
  );

  useEffect(() => {
    setLoadedPlaces(undefined);
    fetchPlaces(1, false);
  }, [fetchPlaces]);

  const placeDeletedHandler = (deletedPlaceId) => {
    setLoadedPlaces((prevPlaces) =>
      prevPlaces.filter(
        (place) => (place._id || place.id) !== deletedPlaceId,
      ),
    );
  };

  return (
    <React.Fragment>
      <h1 className="sr-only">Saved Places</h1>
      <ErrorModal error={error} onClear={clearError} />
      {isLoading && !loadedPlaces && (
        <div className="center">
          <LoadingSpinner />
        </div>
      )}
      {loadedPlaces && (
        <PlaceList
          items={loadedPlaces}
          userId={userId}
          onDeletePlace={placeDeletedHandler}
        />
      )}
      {hasMore && (
        <div className="center" style={{ margin: "1.5rem 0 2.5rem" }}>
          <Button
            onClick={() => fetchPlaces(page + 1, true)}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load More Places"}
          </Button>
        </div>
      )}
    </React.Fragment>
  );
};

export default UserPlaces;
