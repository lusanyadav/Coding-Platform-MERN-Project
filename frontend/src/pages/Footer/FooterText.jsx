import React from 'react'

const FooterText = ({text, link}) => {
  return (
    <>
      <div className="text-[#b0aea5] text-md hover:underline hover:text-[#faf9f5]">
        <a href={link} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      </div>
    </>
  );
}

export default FooterText
