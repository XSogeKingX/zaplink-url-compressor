import React, { useState } from 'react'
import Graph from './Graph'
import { useStoreContext } from '../../contextApi/ContextApi'
import { useFetchMyShortUrls, useFetchTotalClicks } from '../../hooks/useQuery'
import ShortenPopUp from './ShortenPopUp'
import { FaLink } from 'react-icons/fa'
import ShortenUrlList from './ShortenUrlList'
import { useNavigate } from 'react-router-dom'
import Loader from '../Loader' 

const DashboardLayout = () => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [shortenPopUp, setShortenPopUp] = useState(false);

  function onError() {
    navigate("/error");
  }

  const { isLoading, data: myShortenUrls = [], refetch } = useFetchMyShortUrls({
    token,
    onError,
  });

  const { isLoading: loader, data: totalClicks = [] } = useFetchTotalClicks({
    token,
    onError,
  });

  console.log("Data: ",useFetchTotalClicks(token,onError));

  return (
    <div className="lg:px-14 sm:px-8 px-4 min-h-[calc(100vh-64px)] bg-slate-50">
        {loader ? (
          <Loader />
        ) : (
          <div className="lg:w-[90%] w-full mx-auto py-16">
            {/* Graph Section */}
            <div className="h-96 relative bg-white rounded-2xl shadow-md p-6">
              {totalClicks.length === 0 && (
                <div className="absolute flex flex-col justify-center sm:items-center items-end w-full left-0 top-0 bottom-0 right-0 m-auto">
                  <h1 className="text-slate-900 font-serif sm:text-2xl text-lg font-bold mb-2">
                    No Data For This Time Period
                  </h1>
                  <h3 className="sm:w-96 w-[90%] sm:ml-0 pl-6 text-center sm:text-lg text-sm text-slate-600">
                    Share your short link to view where your engagements are coming from
                  </h3>
                </div>
              )}
              <Graph graphData={totalClicks} />
            </div>

            {/* Button */}
            <div className="py-5 sm:text-end text-center">
              <button
                className="bg-gradient-to-r from-blue-600 to-pink-500 px-5 py-2 rounded-md text-white shadow-lg hover:opacity-90 transition"
                onClick={() => setShortenPopUp(true)}
              >
                Create a New Short URL
              </button>
            </div>

            <div>
              {!isLoading && myShortenUrls.length === 0 ? (
                <div className="flex justify-center pt-16">
                  <div className="flex gap-3 items-center justify-center py-6 sm:px-10 px-6 rounded-xl shadow-md bg-blue-50 border border-blue-200">
                    <h1 className="text-blue-700 font-montserrat sm:text-lg text-sm font-semibold">
                      You haven't created any short link yet
                    </h1>
                    <FaLink className="text-blue-600 sm:text-xl text-base" />
                  </div>
                </div>
              ) : (
                <ShortenUrlList data={myShortenUrls} />
              )}
            </div>
          </div>
        )}

        <ShortenPopUp
          refetch={refetch}
          open={shortenPopUp}
          setOpen={setShortenPopUp}
        />
  </div>

  )
}

export default DashboardLayout
