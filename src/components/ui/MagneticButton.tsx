"use client";

import React from "react";
import { useMagnetic } from "@/hooks/useMagnetic";

export const MagneticButton = ({ children, className, ...props }: any) => {
  const ref = useMagnetic();
  return (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  );
};
