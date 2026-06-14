import React from "react";

export default function Progress({ percent }) {
  return (
    <div className="w-full bg-black/15 h-1.5 mb-10 rounded-full overflow-hidden">
      <div 
        className="h-full bg-white transition-all duration-300 ease-out" 
        style={{ width: `${percent}%` }} 
      />
    </div>
  );
}
