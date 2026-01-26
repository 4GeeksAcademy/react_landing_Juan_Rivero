import React from "react";

const Jumbotron = () => {
  return (
    <div className="p-5 mb-4 bg-light rounded-3">
      <div className="container-fluid py-4">
        <h1 className="display-5 fw-bold">A Warm Welcome!</h1>
        <p className="col-md-10 fs-5">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa, ipsam,
          eligendi, in quo sunt possimus non incidunt odit vero aliquid similique
          quaerat nam nobis illo aspernatur vitae fugiat numquam repellat.
        </p>
        <a className="btn btn-primary btn-lg" href="#" role="button">
          Call to action!
        </a>
      </div>
    </div>
  );
};

export default Jumbotron;
