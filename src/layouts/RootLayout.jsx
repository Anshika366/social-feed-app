import { Outlet, useRouteError, isRouteErrorResponse } from "react-router-dom";

export function GlobalErrorBoundary() {
  const error = useRouteError();
  let errorMessage = "An unexpected system crash occurred.";

  if (isRouteErrorResponse(error)) {
    errorMessage = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="error-container">
      <div className="error-card">
        <h1 className="error-title">Oops! Something went wrong</h1>
        <p className="error-text">{errorMessage}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn-primary"
        >
          Reload Application
        </button>
      </div>
    </div>
  );
}

export default function RootLayout() {
  return (
    <div style={{ width: "100%", minHeight: "100vh", display: "block" }}>
      <header className="app-header">
        <div className="header-container">
          <span className="brand-logo">Social Media Feed</span>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
