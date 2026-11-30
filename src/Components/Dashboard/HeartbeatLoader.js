// src/Components/Dashboard/HeartbeatLoader.jsx
import React from "react";
import { useLoader } from "./LoaderContext";

const HeartbeatLoader = ({ src, alt = "loading", size = 100 }) => {
  const { loading } = useLoader();

  return loading ? (
    <div className="heartbeat-overlay">
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="heartbeat-img"
      />
    </div>
  ) : null;
};

export default HeartbeatLoader;
