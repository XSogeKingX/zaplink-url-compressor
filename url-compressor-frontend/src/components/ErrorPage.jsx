import React from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const ErrorPage = ({ message }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-gradient-to-br from-red-50 via-white to-red-100 p-6">
      <FaExclamationTriangle className="text-7xl text-red-600 mb-6 animate-bounce" />
      
      <h1 className="text-4xl font-extrabold mb-3 text-red-700 drop-shadow-md">
        Oops! Something went wrong.
      </h1>

      <p className="text-gray-700 mb-8 text-center text-lg max-w-md">
        {message ? message : "An unexpected error has occurred. Please try again later."}
      </p>

      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:bg-red-700 hover:shadow-xl transition-all duration-300"
      >
        Go Back to Home
      </button>
    </div>
  );
};

export default ErrorPage;
