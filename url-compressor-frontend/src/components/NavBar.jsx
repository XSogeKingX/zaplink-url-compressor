import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/ContextApi";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useStoreContext();
  const path = useLocation().pathname;
  const [navbarOpen, setNavbarOpen] = useState(false);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/login");
  };

  return (
    <div className="h-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 z-50 flex items-center sticky top-0 shadow-md">
      <div className="lg:px-14 sm:px-8 px-4 w-full flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <h1 className="font-bold text-3xl text-white italic hover:scale-105 transition-transform duration-200">
            ZapLink
          </h1>
        </Link>

        {/* Menu */}
        <ul
          className={`flex sm:gap-10 gap-4 sm:items-center sm:mt-0 mt-3 sm:pt-0 pt-3 sm:static absolute left-0 top-[62px] sm:shadow-none shadow-lg 
          ${navbarOpen ? "h-fit sm:pb-0 pb-5" : "h-0 overflow-hidden"}  
          transition-all duration-200 sm:h-fit 
          bg-gradient-to-b sm:bg-none from-indigo-700 via-purple-700 to-pink-700 sm:w-fit w-full sm:flex-row flex-col px-4 sm:px-0 rounded-b-lg`}
        >
          <li className="font-medium">
            <Link
              className={`transition-all duration-200 hover:text-yellow-300 ${
                path === "/" ? "text-yellow-300 font-semibold" : "text-white"
              }`}
              to="/"
            >
              Home
            </Link>
          </li>

          <li className="font-medium">
            <Link
              className={`transition-all duration-200 hover:text-yellow-300 ${
                path === "/about" ? "text-yellow-300 font-semibold" : "text-white"
              }`}
              to="/about"
            >
              About
            </Link>
          </li>

          {token && (
            <li className="font-medium">
              <Link
                className={`transition-all duration-200 hover:text-yellow-300 ${
                  path === "/dashboard"
                    ? "text-yellow-300 font-semibold"
                    : "text-white"
                }`}
                to="/dashboard"
              >
                Dashboard
              </Link>
            </li>
          )}

          {!token && (
            <Link to="/register">
              <li className="sm:ml-0 -ml-1 bg-yellow-300 hover:bg-yellow-500 text-black cursor-pointer w-24 text-center font-semibold px-2 py-2 rounded-md shadow-md transition-all duration-200">
                SignUp
              </li>
            </Link>
          )}
          {!token && (
            <Link to="/login">
              <li className="sm:ml-0 -ml-1 bg-white hover:bg-gray-200 text-black cursor-pointer w-24 text-center font-semibold px-2 py-2 rounded-md shadow-md transition-all duration-200">
                LogIn
              </li>
            </Link>
          )}

          {token && (
            <button
              onClick={onLogOutHandler}
              className="sm:ml-0 -ml-1 bg-yellow-300 hover:bg-yellow-400 text-black cursor-pointer w-24 text-center font-semibold px-2 py-2 rounded-md shadow-md transition-all duration-200"
            >
              LogOut
            </button>
          )}
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setNavbarOpen(!navbarOpen)}
          className="sm:hidden flex items-center"
        >
          {navbarOpen ? (
            <RxCross2 className="text-white text-3xl" />
          ) : (
            <IoIosMenu className="text-white text-3xl" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
