import React, { useEffect, useState, useContext, useCallback } from "react";

import UsersList from "../components/UsersList";
import Button from "../../shared/components/FormElements/Button";
import ErrorModal from "../../shared/components/UIElements/ErrorModal";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner";
import useHttpClient from "../../shared/hooks/http-hook";
import { AuthContext } from "../../shared/context/auth-context";

const USERS_PAGE_LIMIT = 12;

const Users = () => {
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const auth = useContext(AuthContext);

  const [loadedUsers, setLoadedUsers] = useState();
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const fetchUsers = useCallback(
    async (targetPage = 1, append = false) => {
      try {
        const headers = {};

        // ✅ Add token only if user is logged in
        if (auth.token) {
          headers.Authorization = "Bearer " + auth.token;
        }

        const responseData = await sendRequest(
          `${process.env.REACT_APP_BACKEND_URL}/users?page=${targetPage}&limit=${USERS_PAGE_LIMIT}`,
          "GET",
          null,
          headers,
        );

        const incoming = responseData?.users || [];
        setLoadedUsers((prev) =>
          append && Array.isArray(prev) ? [...prev, ...incoming] : incoming,
        );
        setPage(targetPage);
        setHasMore(Boolean(responseData?.pagination?.hasMore));
      } catch (err) {
        console.log(err);
      }
    },
    [sendRequest, auth.token],
  );

  useEffect(() => {
    fetchUsers(1, false);
  }, [fetchUsers]);

  return (
    <React.Fragment>
      <h1 className="sr-only">Travelers</h1>
      <ErrorModal error={error} onClear={clearError} />

      {isLoading && !loadedUsers && (
        <div className="center">
          <LoadingSpinner />
        </div>
      )}

      {loadedUsers && <UsersList items={loadedUsers} />}

      {hasMore && (
        <div className="center" style={{ margin: "1.5rem 0 2.5rem" }}>
          <Button
            onClick={() => fetchUsers(page + 1, true)}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load More Travelers"}
          </Button>
        </div>
      )}
    </React.Fragment>
  );
};

export default Users;
