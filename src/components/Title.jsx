import React from "react";

const Title = ({ title }) => {
  return (
    <h1 className="text-[30px] flex  my-3 gap-x-2 items-center justify-center">
      {title} <span className="w-20 h-px bg-white" />
    </h1>
  );
};

export default Title;
