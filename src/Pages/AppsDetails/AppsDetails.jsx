import { useParams } from "react-router";
import useApps from "../../Hooks/useApps";
import iconDownload from "../../assets/icon-downloads.png";
import iconRating from "../../assets/icon-ratings.png";
import iconReviews from "../../assets/icon-review copy 2.png";

import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AppsDetails = () => {
  const { id } = useParams();
  const { Apps, loading } = useApps();

  const product = Apps.find((p) => String(p.id) === id);
  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!product) return <p className="text-center mt-10">Product not found</p>;

  const { image, reviews, ratingAvg, downloads, companyName, description, ratings, title } = product;



  const handleToInstall = () => {
    const existingList = JSON.parse(localStorage.getItem('install'))
    let updatedList = []
    if(existingList) {
      const isDuplicate = existingList.some(p => p.id === product.id)
      if(isDuplicate) return alert('Sorry ')
      updatedList = [...existingList, product]
    }else{
      updatedList.push(product)
    }
      localStorage.setItem('install', JSON.stringify(updatedList))
  }


  return (
    <div className="container mx-auto p-4">
      <div className="bg-white border shadow-md rounded-xl overflow-hidden">
        {/* Header: Image + Info */}
        <div className="flex flex-col md:flex-row gap-6 p-6">
          {/* Image */}
          <figure className="md:w-1/3 w-full h-64 md:h-80">
            <img
              className="w-full h-full object-cover rounded-lg"
              src={image}
              alt={title}
            />
          </figure>

          {/* Info */}
          <div className="md:w-2/3 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">{title}</h2>
              <p className="text-gray-600 mb-4">Company: <span className="font-medium">{companyName}</span></p>

              <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                <div className="bg-gray-100 p-3 rounded-lg flex flex-col items-center">
                  <img className="h-10 mb-1" src={iconDownload} alt="downloads" />
                  <p className="text-sm font-semibold">Downloads</p>
                  <p className="text-lg font-bold">{downloads}</p>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg flex flex-col items-center">
                  <img className="h-10 mb-1" src={iconRating} alt="rating" />
                  <p className="text-sm font-semibold">Rating</p>
                  <p className="text-lg font-bold">{ratingAvg}</p>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg flex flex-col items-center">
                  <img className="h-10 mb-1" src={iconReviews} alt="reviews" />
                  <p className="text-sm font-semibold">Reviews</p>
                  <p className="text-lg font-bold">{reviews.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <button onClick={handleToInstall} className="btn bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg mt-2 w-full md:w-auto">
              Install
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="p-6 bg-gray-50">
          <h3 className="text-xl font-semibold mb-4">Wishlist Summary</h3>
          <div className="w-full h-64 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                layout="vertical"
                data={ratings}
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid stroke="#e0e0e0" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" barSize={20} fill="#413ea0" />
                <Line dataKey="count" stroke="#ff7300" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Description */}
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2">Description</h3>
          <p className="text-gray-700">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default AppsDetails;
