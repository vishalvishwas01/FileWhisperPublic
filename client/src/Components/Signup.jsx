import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { handleError, handleSucess } from "../utils/utils";
import logo from "../assets/logo.svg";

const Signup = () => {
  const navigate = useNavigate();

  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    const copySignupInfo = { ...signupInfo };
    copySignupInfo[name] = value;
    setSignupInfo(copySignupInfo);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { name, email, password } = signupInfo;
    if (!name || !email || !password) {
      return handleError("all field are required");
    }

    try {
      const url = "https://filewhisper.onrender.com/auth/signup";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupInfo),
      });
      const result = await response.json();
      const { success, message, error } = result;
      if (success) {
        handleSucess(message);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else if (error) {
        const details = error?.details[0].message;
        handleError(details);
      } else if (!success) {
        handleError(message);
      }
      console.log(result);
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#121212] relative overflow-hidden w-full">
        <div class="absolute top-0 z-[5] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>
        {/* Centered glass card */}
        <div className="relative z-10 w-full max-w-sm rounded-3xl bg-gradient-to-r from-[#ffffff10] to-[#121212] backdrop-blur-sm shadow-2xl p-8 flex flex-col items-center">
          {/* Logo */}
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white p-1 mb-6 shadow-lg">
            <img src={logo} />
          </div>
          {/* Title */}
          <h2 className="text-2xl font-semibold text-white mb-6 text-center">
            FileWhisper
          </h2>
          {/* Form */}
          <div className="flex flex-col w-full gap-4">
            <div className="w-full flex flex-col gap-3">
              {/* <label htmlFor='email'>email</label> */}
              <input
                placeholder="Name"
                type="text"
                autoFocus
                name="name"
                value={signupInfo.name}
                className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                onChange={handleChange}
              />
              {/* <label htmlFor='email'>email</label> */}
              <input
                placeholder="Email"
                type="email"
                name="email"
                value={signupInfo.email}
                className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                onChange={handleChange}
              />

              {/* <label htmlFor='password'>password</label> */}
              <input
                placeholder="Password"
                type="password"
                name="password"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleLogin();
                  }
                }}
                value={signupInfo.password}
                className="w-full px-5 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                onChange={handleChange}
              />
              {/* {error && (
              <div className="text-sm text-red-400 text-left">{error}</div>
            )} */}
            </div>
            <hr className="opacity-10" />
            <div>
              <button
                onClick={handleSignup}
                className="w-full bg-white/10 text-white font-medium px-5 py-3 rounded-full shadow hover:bg-white/20 transition mb-3 text-sm"
              >
                Sign up
              </button>
              {/* Google Sign In */}
              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-b from-[#232526] to-[#2d2e30] rounded-full px-5 py-3 font-medium text-white shadow hover:brightness-110 transition mb-2 text-sm">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>
              <div className="w-full text-center mt-2">
                <span className="text-xs text-gray-400">
                  Already have an account ?{" "}
                  <Link
                    to="/login"
                    href="#"
                    className="underline text-white/80 hover:text-white"
                  >
                    Login
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
        <ToastContainer />
      </div>
    </>
  );
};

export default Signup;
