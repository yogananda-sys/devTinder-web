import axios from "axios";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [isLoginForm, setIsLoginForm] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      //console.log(res.data);
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (err) {
      //console.error(err.response);
      setError(err?.response?.data || "Something went wrong");
    }
  };

  const handleSignup = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true },
      );
      dispatch(addUser(res.data.data));
      return navigate("/profile");
    } catch (err) {
      //console.error(err.response);
      setError(err?.response?.data || "Something went wrong");
    }
  };

  return (
    <div className="min-h-80 flex items-center justify-center bg-linear-to-br from-indigo-950 via-slate-900 to-purple-950 px-4">
      <div className="w-full max-w-sm py-10">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <LogIn size={30} className="text-white" />
            </div>

            <h2 className="text-2xl font-bold text-white">
              {isLoginForm ? "Welcome Back!" : "Create Account"}
            </h2>
            <p className="text-gray-300 mt-1">
              {isLoginForm
                ? "Login to continue your journey"
                : "Sign up to get started"}
            </p>
          </div>

          {/* Form */}
          <div className="space-y-2">
            <>
              {/* First Name */}
              {!isLoginForm && (
                <div className="form-control w-full mb-6">
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    <span className="label-text text-white font-semibold">
                      First Name
                    </span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter first name"
                    className="w-full pl-4 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
              )}
              {/* Last Name */}
              {!isLoginForm && (
                <div className="form-control w-full mb-5">
                  <label className="block text-sm font-medium text-gray-200 mb-2">
                    <span className="label-text text-white font-semibold ">
                      Last Name
                    </span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter last name"
                    className="w-full pl-4 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              )}
            </>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/30"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            {isLoginForm && (
              <div className="flex justify-end">
                <a
                  href="/forgot-password"
                  className="text-sm text-indigo-300 hover:text-indigo-200 transition"
                >
                  Forgot Password?
                </a>
              </div>
            )}
            <p className="text-red-500">{error}</p>
            {/* Login Button */}
            <button
              onClick={isLoginForm ? handleLogin : handleSignup}
              className="w-full py-3.5 mt-3 rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 text-white font-semibold text-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-300"
            >
              {isLoginForm ? "Login" : "Sign Up"}
            </button>
          </div>

          {/* Footer */}

          <div className="mt-8 text-center">
            <p className="text-gray-300 text-sm">
              {isLoginForm
                ? "Don't have an account?"
                : "Already have an account?"}
              <a
                href="#"
                onClick={() => setIsLoginForm((val) => !val)}
                className="text-indigo-300 font-semibold ml-1 hover:text-white transition"
              >
                {isLoginForm ? "Sign Up" : "Login"}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
