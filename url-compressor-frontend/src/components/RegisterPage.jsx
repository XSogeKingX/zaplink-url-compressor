import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import TextField from './TextField';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import toast from 'react-hot-toast';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [loader, setLoader] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    } = useForm({
        defaultValues: {
            username: "",
            email: "",
            password: "",
        },
        mode: "onTouched",
    });

    const registerHandler = async (data) => {
        setLoader(true);
        try {
            const { data: response } = await api.post(
                "/api/auth/public/register",
                data
            );
            reset();
            navigate("/login");
            toast.success("Registeration Successful!")
        } catch (error) {
            console.log(error);
            toast.error("Registeration Failed!")
        } finally {
            setLoader(false);
        }
    };

  return (
    <div className="min-h-[calc(100vh-64px)] flex justify-center items-center bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
        <form
            onSubmit={handleSubmit(registerHandler)}
            className="sm:w-[450px] w-[360px] shadow-lg bg-white/90 backdrop-blur-md py-8 sm:px-8 px-4 rounded-2xl"
        >
            <h1 className="text-center font-serif text-indigo-600 font-bold lg:text-3xl text-2xl">
            Register Here
            </h1>

            <hr className="mt-2 mb-5 border-indigo-200" />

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
                label="Email"
                required
                id="email"
                type="email"
                message="*Email is required"
                placeholder="Type your email"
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
            {loader ? "Loading..." : "Register"}
            </button>

            <p className="text-center text-sm text-slate-600 mt-4">
            Already have an account?{" "}
            <Link
                className="font-semibold underline text-indigo-600 hover:text-purple-600"
                to="/login"
            >
                Login
            </Link>
            </p>
        </form>
    </div>

  )
}

export default RegisterPage