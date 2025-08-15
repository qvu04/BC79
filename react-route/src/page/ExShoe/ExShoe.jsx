import React, { useState } from "react";
import { listShoe } from "./dataShoe";
import ItemShoe from "./ItemShoe";
import DetailShoe from "./DetailShoe";
import ListShoe from "./ListShoe";
import CartShoe from "./CartShoe";
import { useSelector } from "react-redux";
export default function ExShoe() {
  return (
    <div>
      <DetailShoe />
      <div className="flex">
        <div className="w-1/2">
          <ListShoe
          />
        </div>
        <CartShoe />
      </div>
    </div>
  );
}
