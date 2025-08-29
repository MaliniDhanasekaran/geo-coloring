import React from "react";
import { ReactComponent as WorldSVG } from "../assets/world.svg";
import "./WorldMap.css";

const WorldMap = () => (
  <div className="world-map">
    <WorldSVG className="map-svg" />
  </div>
);

export default WorldMap;
