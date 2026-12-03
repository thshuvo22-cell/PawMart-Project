import React from "react";
import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import errorArtwork from "../assets/Error.webp";
import "./Error.css";

const Error = () => {
  const routeError = useRouteError();
  const isNotFound = isRouteErrorResponse(routeError) && routeError.status === 404;
  const title = isNotFound ? "Page not found" : "Something went off track";
  const description = isNotFound
    ? "The page you’re looking for may have moved, or the link may be incorrect."
    : "We couldn’t load this page right now. Please return home and try again.";

  return (
    <main className="paw-error-page">
      <div className="paw-error-glow paw-error-glow-one" aria-hidden="true" />
      <div className="paw-error-glow paw-error-glow-two" aria-hidden="true" />
      <section className="paw-error-card">
        <div className="paw-error-art-wrap">
          <span className="paw-error-orbit paw-error-orbit-one" aria-hidden="true" />
          <span className="paw-error-orbit paw-error-orbit-two" aria-hidden="true" />
          <img src={errorArtwork} alt="A friendly illustration for the missing page" className="paw-error-art" />
          <span className="paw-error-code">{isNotFound ? "404" : "OOPS"}</span>
        </div>
        <div className="paw-error-content">
          <span className="paw-error-eyebrow"><span /> PAWMART NAVIGATION</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="paw-error-actions">
            <Link to="/" className="paw-error-home">Back to homepage <span aria-hidden="true">→</span></Link>
            <button type="button" className="paw-error-back" onClick={() => window.history.back()}>Go back</button>
          </div>
          <div className="paw-error-footnote">Need a paw? Visit our <Link to="/support">Support Center</Link>.</div>
        </div>
      </section>
    </main>
  );
};

export default Error;
