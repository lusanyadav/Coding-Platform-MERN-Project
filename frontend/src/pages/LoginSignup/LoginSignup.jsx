import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useForm } from "react-hook-form";
const LoginSignup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = async(data) => {
    console.log(data);
  }

  const [checkPassword, setCheckPassword] = useState(false);
  const handleCheckPassword = () => {
    setCheckPassword(!checkPassword);
    return;
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-full h-[100vh] bg-[#faf9f5] flex flex-row justify-center border">
          <div className="flex flex-col border h-[70%] shadow-2xl rounded-md items-center w-1/2 justify-center mt-25">
            <div className="flex w-[23rem] text-[#0f0f0e] gap-10 flex-row justify-center">
              <div className="hover:cursor-pointer border rounded-md hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition duration-200 rounded-md px-2 py-1">
                Log in
              </div>
              <div className="hover:cursor-pointer border rounded-md hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition duration-200 rounded-md px-2 py-1">
                Sign up
              </div>
            </div>

            <div className="mt-8">
              <div>
                <label htmlFor="email" className="text-[#0f0f0e] text-sm">
                  User Name
                </label>
                <br />

                <div className="border rounded-md">
                  <input
                    {...register("emailField", {
                      required: "Username is required",
                      minLength: {
                        value: 3,
                        message: "Minimum length should be 3",
                      },
                      maxLength: {
                        value: 10,
                        message: "Maximum length should be 10",
                      },
                    })}
                    id="email"
                    type="text"
                    placeholder="Enter username"
                    className="px-3 h-[2.3rem] w-[23rem] text-[#0f0f0e] border-[#0f0f0e] leading-1 outline-none"
                  />
                </div>
                {errors.emailField && (
                  <p className="text-sm text-red-600">
                    {errors.emailField.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="password" className="text-[#0f0f0e] text-sm">
                  Password
                </label>
                <br />
                <div className="border rounded-md w-[23rem]">
                  <input
                    id="password"
                    {...register("passwordField", {
                      required: "Password is required",
                      minLength: {
                        value: 4,
                        message: "Minimum length should be 4",
                      },
                      maxLength: {
                        value: 6,
                        message: "Maximum length should be 6",
                      },
                    })}
                    type="text"
                    placeholder="Enter password"
                    className="px-3 h-[2.3rem] w-[21rem] text-[#0f0f0e] border-[#0f0f0e] outline-none"
                  />

                  {checkPassword && (
                    <FontAwesomeIcon
                      onClick={handleCheckPassword}
                      className="hover:cursor-pointer"
                      icon={faEye}
                    />
                  )}
                  {checkPassword == false && (
                    <FontAwesomeIcon
                      onClick={handleCheckPassword}
                      className="hover:cursor-pointer"
                      icon={faEyeSlash}
                    />
                  )}
                </div>
                {errors.passwordField && (
                  <p className="text-sm text-red-600">
                    {errors.passwordField.message}
                  </p>
                )}
              </div>
            </div>
            <br />
            <div className="flex text-[#0f0f0e] w-[23rem] flex-row justify-end">
              <p className="text-sm underline hover:text-blue-700 underline-[#0f0f0e] hover:cursor-pointer ">
                Forgot Password?
              </p>
            </div>
            <br />

            <button
              type="submit"
              className="hover:cursor-pointer px-3 h-[2.3rem] mb-10 border rounded-md hover:bg-[#0f0f0e] transition duration-200 hover:text-[#f7f6f2] transition duration-200 px-2 py-1 w-[23rem] border text-[#0f0f0e] flex flex-row justify-center"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default LoginSignup;

