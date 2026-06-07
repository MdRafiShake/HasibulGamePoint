import React, { useEffect } from "react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../Auth/auth";
import { loginSuccess } from "../redux/features/authSlice";

const Navbar = () => {
  const [menuClick, setMenuClick] = useState(false);
  const [name, setName] = useState("");


  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    // Set up listener
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
    
        dispatch(loginSuccess(currentUser));
      } else {
        setUser(null);
      }
      // setLoading(false);
    
      setName(currentUser.displayName);
    });

    // Clean up listener on unmount
    return () => unsubscribe();
  }, []);

  return (
    <div className="navbar w-full h-[100px] lg:h-[100px] 2xl:h-[150px] text-white flex justify-between items-center backdrop-blur bg-slate-950/70 border-b border-white/5 z-50 sticky top-0 max-w-[2000px] mx-auto 2xl:rounded-xl ">
      <Link to="/">
        <div className="logo flex justify-center items-center gap-[10px] ml-[0.5rem] lg:ml-[2rem]">
          <img
            src="../public/hgplogo.jpg"
            alt=""
            className="w-[50px] lg:w-[70px] 2xl:w-[110px] rounded-full border-2 border-blue-500"
          />

          <h1
            id="logoText"
            className="text-md lg:text-xl 2xl:text-2xl font-bold"
          >
            <h1>Hasibul Game Point</h1>
            <p className="text-[10px] lg:text-sm font-sans text-gray-400">
              Fast top‑ups • Trusted service
            </p>
          </h1>
        </div>
      </Link>

      <div className="logIn flex justify-center items-center flex-row mr-[0.5rem] lg:mr-[2rem]">
        <div className="menu hidden lg:block mr-10">
          <ul className="flex justify-center items-center gap-[5px] lg:gap-[20px] lg:text-xl 2xl:text-3xl font-medium">
            <Link to="/">
              <li className="cursor-pointer border-b-3 border-transparent hover:border-blue-500 pb-1 transition duration-[300ms]">
                Home
              </li>
            </Link>
            <Link to="/support">
              <li className="cursor-pointer border-b-3 border-transparent hover:border-blue-500 pb-1 transition duration-[300ms]">
                Support
              </li>
            </Link>
          </ul>
        </div>

        {!name ? (
          <Link to="/login">
            <button
              className="px-5 py-2 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg 
      font-semibold tracking-wide hover:from-blue-600 hover:to-blue-800 
      shadow-md hover:shadow-blue-500/50 transition duration-300 cursor-pointer text-sm md:text-lg 2xl:text-3xl"
            >
              Log In
            </button>
          </Link>
        ) : (
          <Link to="/profile">
            <div
              className="px-2 md:px-5 py-2 md:py-3 bg-gradient-to-r from-green-500 to-green-700 rounded-full 
      font-semibold tracking-wide hover:from-green-600 hover:to-green-800 
      shadow-md hover:shadow-green-500/50 transition duration-300 cursor-pointer text-[11px] md:text-lg 2xl:text-3xl"
            >
              {name.split(" ")[0].length > 5
                ? name.split(" ")[0].slice(0, 5)
                : name.split(" ")[0]}
            </div>
          </Link>
        )}

        <button
          className="block lg:hidden cursor-pointer ml-4 p-2 rounded-md bg-gradient-to-r from-gray-800 to-gray-900 hover:from-blue-700 hover:to-blue-500 transition duration-300 "
          onClick={() => setMenuClick(!menuClick)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
            />
          </svg>
        </button>
      </div>

      {menuClick && (
        <div className="mobileMenu absolute top-[100px] right-0 w-[8rem] bg-slate-900/95 backdrop-blur-md border-b border-white/10 lg:hidden flex flex-col justify-center items-center gap-4 py-4 z-10 rounded-lg border-2 mr-[0.5rem] lg:mr-[2rem]">
          <ul className="flex flex-col justify-center items-center gap-4 text-xl font-medium w-full">
            <Link to="/">
              <li className="cursor-pointer border-b-3 border-transparent hover:border-blue-500 pb-1 transition duration-[300ms] w-full text-center">
                Home
              </li>
            </Link>
            <Link to="/support">
              <li className="cursor-pointer border-b-3 border-transparent hover:border-blue-500 pb-1 transition duration-[300ms] w-full text-center">
                Support
              </li>
            </Link>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
