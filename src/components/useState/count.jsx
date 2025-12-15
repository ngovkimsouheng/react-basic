import React, { useState } from "react";

export function count() {
  let [count, setCount] = useState(0);
  let [isDelete, setIsDelete] = useState(false);
  useEffect(() => {
    console.log("use effect called");
  }, [isDelete]);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => (setCount = count++)}>click to count</button>
      <button onClick={() => setIsDelete(!isDelete)}></button>
    </div>
  );
}
