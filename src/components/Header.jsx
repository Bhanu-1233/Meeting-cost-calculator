import React from "react";
import { formatCurrency } from "../utils/format.js";

function Header({ totalCost }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Meeting Cost Calculator</p>
        <h1>Price the meeting before you send the invite.</h1>
      </div>
      <div className="total-pill" aria-live="polite">
        <span>Total cost</span>
        <strong>{formatCurrency(totalCost)}</strong>
      </div>
    </header>
  );
}

export default Header;
