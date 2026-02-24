import React from "react";

import { MdOutlineChangeCircle, MdOutlineSupportAgent } from "react-icons/md";
import { PiSealCheckFill } from "react-icons/pi";

const policies = [
  {
    icon: MdOutlineChangeCircle,
    text: "Easy Returns",
    description: "Hassle free returns within days",
  },
  {
    icon: MdOutlineSupportAgent,
    text: "24/7 Support",
    description: "Customer help available anytime",
  },
  {
    icon: PiSealCheckFill,
    text: "Secure Payment",
    description: "Safe and encrypted checkout process",
  },
];
const OurPolicy = () => {
  return (
    <div className=" grid grid-cols-3 gap-8 mt-30 ">
      {policies.map((policy, idx) => (
        <div key={idx} className="  text-center items-center justify-center flex flex-col">
          <span className="text-7xl text-white">
            <policy.icon />
          </span>
          <span className="mt-4 text-2xl">{policy.text}</span>
          <span className="text-base">{policy.description}</span>
        </div>
      ))}
    </div>
  );
};

export default OurPolicy;
