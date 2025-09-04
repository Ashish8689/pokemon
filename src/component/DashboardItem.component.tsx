import React, { useEffect, useMemo, useState } from "react";

const DashboardItem = ({ data }) => {
  const pokemonId = useMemo(() => {
    return data.url.split("/").slice(-2).join("");
  }, [data.url]);

  return (
    <div className="dashboard-grid-item">
      <img className="dashboard-grid-item-image"
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemonId}.svg`}
        alt={data.name}
      />

      <h5>{data.name}</h5>
    </div>
  );
};

export default DashboardItem;
