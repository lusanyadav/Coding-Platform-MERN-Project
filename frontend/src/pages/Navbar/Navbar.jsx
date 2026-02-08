import React from "react";
import Button from "../Button/Button";

const Navbar = () => {
  return (
    <>
      <div className="navbar shadow shadow-lg mt h-[11%] w-full flex flex-row justify-between items-center px-10">
        <div className="">
          <h1 className="text-4xl">Logo</h1>
        </div>
        <div className="flex gap-16 flex-row justify-between">
          <Button text="About Us" page="about" />
          <Button text="Practice" page="practice" />
          <Button text="Log In" page="login" />
          <Button text="Sign Up" page="signup" />
        </div>
      </div>
    </>
  );
};

export default Navbar;
