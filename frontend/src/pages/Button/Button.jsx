import React from 'react'

const Button = ({text, page}) => {
  return (
    <>
      <div className="hover:cursor-pointer hover:bg-[#0f0f0e] hover:text-[#f7f6f2] transition-all duration-200 rounded-md px-2 py-1">
        {text}
      </div>
    </>
  );
}

export default Button
