import React, { useState } from 'react'
import { useStoreContext } from '../../contextApi/ContextApi';
import { useForm } from 'react-hook-form';
import { data } from 'autoprefixer';
import TextField from '../TextField';
import { Tooltip } from '@mui/material';
import { RxCross2 } from 'react-icons/rx';
import api from '../../api/api';
import toast from 'react-hot-toast';

const CreateNewShorten = ({ setOpen, refetch }) => {
    const { token } = useStoreContext();
    const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      originalUrl: "",
    },
    mode: "onTouched",
  });

  const createShortUrlHandler = async (data) => {
    setLoading(true);
    try {
        const { data: res } = await api.post("/api/urls/shorten", data, {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: "Bearer " + token,
            },
          });

          const shortenUrl = `${import.meta.env.VITE_REACT_FRONT_END_URL + "/s/" + `${res.shortUrl}`}`;
          navigator.clipboard.writeText(shortenUrl).then(() => {
            toast.success("Short URL Copied to Clipboard", {
                position: "bottom-center",
                className: "mb-5",
                duration: 3000,
            });
          });

          // await refetch();
          reset();
          setOpen(false);
    } catch (error) {
        toast.error("Create ShortURL Failed");
    } finally {
        setLoading(false);
    }
  };


  return (
    <div className=" flex justify-center items-center bg-white rounded-md">
    <form
      onSubmit={handleSubmit(createShortUrlHandler)}
      className="sm:w-[450px] w-[360px] relative shadow-custom pt-8 pb-5 sm:px-8 px-4 rounded-lg bg-white"
    >
      <h1 className="font-montserrat text-center font-bold sm:text-2xl text-[22px] text-slate-800">
        Create New Shorten Url
      </h1>

      <hr className="mt-2 sm:mb-5 mb-3 border-slate-300" />

      <div>
        <TextField
          label="Enter URL"
          required
          id="originalUrl"
          placeholder="https://example.com"
          type="url"
          message="Url is required"
          register={register}
          errors={errors}
        />
      </div>

      <button
        className="w-32 py-2 my-3 rounded-md font-semibold text-white 
                  bg-gradient-to-r from-indigo-500 to-pink-400
                  hover:from-indigo-600 hover:to-blue-700 
                  transition-all duration-300 shadow-md hover:shadow-lg"
        type="submit"
      >
        {loading ? "Loading..." : "Create"}
      </button>

      {!loading && (
        <Tooltip title="Close">
          <button
            disabled={loading}
            onClick={() => setOpen(false)}
            className="absolute right-2 top-2 p-1 rounded-full 
                      bg-gray-100 hover:bg-red-100 transition"
          >
            <RxCross2 className="text-gray-700 hover:text-red-600 text-2xl" />
          </button>
        </Tooltip>
      )}
    </form>

    </div>
  )
}

export default CreateNewShorten