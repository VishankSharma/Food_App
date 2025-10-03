// Simmer.js
import React from "react";
import { Skeleton, Stack, Box } from "@mui/material";

const SimmerMenu = () => {
  return (
    <div className="w-full p-4">
      {/* Restaurant Info Skeleton */}
      <Box className="mb-4">
        <Skeleton variant="text" width={180} height={40} />
        <Skeleton variant="text" width={120} height={20} />
        <Skeleton variant="rectangular" width="100%" height={100} className="mt-2" />
      </Box>

      {/* Deals Skeleton */}
      <Stack direction="row" spacing={2} className="overflow-x-auto py-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Box key={idx} className="flex-shrink-0 w-60 p-2 border border-gray-200 rounded-2xl">
            <Skeleton variant="rectangular" width={50} height={50} />
            <Skeleton variant="text" width="80%" height={20} className="mt-2" />
            <Skeleton variant="text" width="60%" height={20} />
          </Box>
        ))}
      </Stack>

      {/* Menu Skeleton */}
      <Box className="mt-4">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Box key={idx} className="mb-2 p-2 border border-gray-200 rounded-xl">
            <Skeleton variant="text" width="40%" height={20} />
            <Skeleton variant="text" width="60%" height={20} />
          </Box>
        ))}
      </Box>
    </div>
  );
};

export default SimmerMenu;
