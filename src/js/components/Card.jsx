import React from "react";

const Card = ({ title, text, buttonLabel, buttonUrl, imageUrl }) => {
  return (
    <div className="card h-100">
      <img src={imageUrl} className="card-img-top" alt={title} />

      <div className="card-body text-center">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
      </div>

      <div className="card-footer text-center bg-white">
        <a href={buttonUrl} className="btn btn-primary">
          {buttonLabel}
        </a>
      </div>
    </div>
  );
};

export default Card;
