import React, { useEffect, useState } from "react";
import iconDownload from "../../assets/icon-downloads.png";
import iconRating from "../../assets/icon-ratings.png";

const InstallList = () => {
  const [install, setInstall] = useState([]);
  const [sortOrder, setSortOrder] = useState('none')

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("install"));
    if (savedList) setInstall(savedList);
  }, []);


  const sortedItem = () =>{
    if(sortOrder === 'size-asc'){
      return [...install].sort((a, b)=> a.size - b.size)
    }else if (sortOrder === 'size-desc'){
      return [...install].sort((a, b) => b.size - a.size)
    }else{
      return install
    }
  }

  

const handleUnInstall = id =>{
  const existingList = JSON.parse(localStorage.getItem('install'))
   let updatedList = existingList.filter(p => p.id !== id)
      setInstall(updatedList)
      localStorage.setItem('install', JSON.stringify(updatedList))
}

  if (install.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold">No Installed Products 😔</h2>
        <p className="text-gray-500 mt-2">
          You haven’t installed anything yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mt-20 mb-25">
        <h2 className="text-center text-4xl bold">Your Installed Apps</h2>
        <p className="text-center text-xl text-gray-400">Explore All Trending Apps on the Market developed by us</p>
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold">
          Installed Apps
          <span className="text-sm text-gray-500 ml-2">
            ({install.length}) Apps Found
          </span>
        </h1>
        
        <label>
          <select
          className="select-bordered"
          value={sortOrder}
          onChange={e => setSortOrder(e.target.value)}
          >
            <option value='none'>Sort by price</option>
            <option value='size-asc'>Low-&gt;High</option>
            <option value='size-desc'>High-&gt;Low</option>
          </select>
        </label>

      </div>

      {/* Cards */}
      <div className="space-y-4 mb-5">
        {sortedItem().map((p, index) => (
          <div
            key={index}
            className="card card-side bg-base-100 shadow-md border hover:shadow-xl transition"
          >
            <figure className="p-4">
              <img
                className="w-24 h-24 rounded-xl object-cover"
                src={p.image}
                alt={p.title}
              />
            </figure>

            <div className="card-body">
              <h2 className="card-title">{p.title}</h2>
              <p className="text-sm text-gray-500">{p.companyName}</p>

              {/* Stats */}
              <div className="flex gap-4 mt-2 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <img className="w-4 h-4" src={iconDownload} alt="downloads" />
                  <span>{p.downloads}</span>
                </div>

                <div className="flex items-center gap-1">
                  <img className="w-4 h-4" src={iconRating} alt="rating" />
                  <span>{p.ratingAvg}</span>
                </div>

                <div className="flex items-center gap-1">
                  <span>{p.size} MB</span>
                </div>
              </div>

              <div className="card-actions justify-end mt-4">
                <button onClick={() => handleUnInstall(p.id)} className="btn btn-error btn-sm">
                  Uninstall
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstallList;