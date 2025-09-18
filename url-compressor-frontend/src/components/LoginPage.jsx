import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';
import { useStoreContext } from '../contextApi/ContextApi';

const LoginPage = () => {
    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);
    const { setToken } = useStoreContext();

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm({
        defaultValues: {
            username: "",
            password: "",
        },
        mode: "onTouched",
    });

    const loginHandler = async (data) => {
        setLoader(true);
        try {
            const { data: response } = await api.post(
                "/api/auth/public/login",
                data
            );
            console.log("Token: ",response.token);
            setToken(response.token);
            localStorage.setItem("JWT_TOKEN", response.token);
            toast.success("Login Successful!");
            reset();
            navigate("/dashboard");
        } catch (error) {
            console.log(error);
            toast.error("Login Failed!");
        } finally {
            setLoader(false);
        }
    };

  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center items-center bg-gradient-to-r from-indigo-50 via-blue-100 to-indigo-50">
      <form
        onSubmit={handleSubmit(loginHandler)}
        className="sm:w-[450px] w-[360px] shadow-2xl py-10 sm:px-10 px-6 rounded-2xl bg-white border border-indigo-100"
      >
        <h1 className="text-center font-serif text-indigo-700 font-bold lg:text-3xl text-2xl mb-3">
          Welcome Back
        </h1>

        <hr className="mb-6 border-indigo-200" />

        <div className="flex flex-col gap-4">
          <TextField
            label="UserName"
            required
            id="username"
            type="text"
            message="*Username is required"
            placeholder="Type your username"
            register={register}
            errors={errors}
          />

          <TextField
            label="Password"
            required
            id="password"
            type="password"
            message="*Password is required"
            placeholder="Type your password"
            register={register}
            min={6}
            errors={errors}
          />
        </div>

        <button
          disabled={loader}
          type="submit"
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold w-full py-2.5 rounded-md my-5 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] disabled:opacity-60"
        >
          {loader ? "Loading..." : "Login"}
        </button>

        <p className="text-center text-sm text-slate-600 mt-6">
          Don&apos;t have an account?{" "}
          <Link
            className="font-semibold underline hover:text-indigo-700"
            to="/register"
          >
            <span className="text-purple-600"> Sign Up</span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
