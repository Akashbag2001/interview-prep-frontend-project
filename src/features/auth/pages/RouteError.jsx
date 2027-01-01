import { Link, isRouteErrorResponse, useRouteError } from "react-router";

const RouteError = () => {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? error.statusText || `Request failed with status ${error.status}`
    : error instanceof Error
      ? error.message
      : "Something unexpected happened.";

  return (
    <main className="route-error">
      <div className="route-error__content">
        <p className="route-error__eyebrow">ResumeForge</p>
        <h1>Something went wrong.</h1>
        <p>{message}</p>
        <Link className="button primary-button" to="/">
          Back to home
        </Link>
      </div>
    </main>
  );
};

export default RouteError;
