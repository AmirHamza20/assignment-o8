import React from "react";
import IconRating from "../../assets/icon-ratings.png"
import iconDownload from "../../assets/icon-downloads.png"
import { Link } from "react-router";

const GameCard = ({product}) => {
    const {image, title, ratingAvg, downloads, id } = product
  return (
    <div>
     <Link to={`/AllApps/${id}`}>
      <div className="card bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out">
        <figure className="h-48 overflow-hidden">
          <img
          className="w-full object-cover"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          
        </div>
        <div className="flex justify-between">
            <button className="btn gap-2"><img src={iconDownload} alt="rating" className="w-4 h-4" />{downloads}</button>
            <Link></Link>
            <p className="btn gap-2">{ratingAvg}<img src={IconRating} alt="rating" className="w-4 h-4" /></p>
        </div>
      </div>
     </Link>
    </div>
  );
};

export default GameCard;
