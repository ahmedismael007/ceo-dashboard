import React from "react";
import Surface from "./Surface";
import { Skeleton } from "@mui/material";

const CardsLoading = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
      {[...Array(12)].map((_, idx) => (
        <Surface key={idx}>
          <div className="flex flex-col items-center gap-4">
            {/* Icon skeleton */}
            <Skeleton variant="circular" width={80} height={80} />

            {/* Text lines */}
            <div className="w-full flex flex-col items-center gap-2">
              <Skeleton variant="text" width="60%" height={20} />
              <Skeleton variant="text" width="40%" height={20} />
            </div>
          </div>
        </Surface>
      ))}
    </div>
  );
};

export default CardsLoading;
