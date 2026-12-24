import { cn } from "../../lib/utils";
import React from "react";

const Container = ({ children, className }) => {
  return (
    <div className={cn("w-[90%] max-w-[1550px] mx-auto", className)}>
      {children}
    </div>
  );
};

export default Container;
