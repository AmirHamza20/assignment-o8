import React, { useState } from "react";
import useApps from "../../Hooks/useApps";
import GameCard from "../../Components/GameCard/GameCard";

const AllApps = () => {
  const { Apps } = useApps();
  const [search, setSearch] = useState('')
  const term = search.trim().toLocaleLowerCase()

  const searchedProducts = term 
  ? Apps.filter(product =>
    product.title.toLocaleLowerCase().includes(term)
  )
  : Apps
  
  return (
    <div>
      <div className="flex justify-between mt-6 items-center">
        <h1 className="text-2xl font-semibold">
          All Apps{" "}
          <span className="text-sm text-gray-500">
            ({searchedProducts.length}) Apps Found
          </span>
        </h1>
        <label className="input">
          <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="Search Products"></input>
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-4 md:py-8 lg:py-12">
        {searchedProducts.map((product) => (
          <GameCard key={product.id} product={product}></GameCard>
        ))}
      </div>
    </div>
  );
};

export default AllApps;
