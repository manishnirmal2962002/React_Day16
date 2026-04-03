//------------------------React.Memo------------------------------------------------------------------------------

import React, { useState } from "react";
import Child from "./";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <Child name="Manish" />
    </div>
  );
}

export default App;

//-------------------------------Custom Comparision Memo---------------------------------------------------------------
// import React from "react";

// const Child = ({ name }) => {
//   console.log("Child rendered");

//   return <h2>Hello {name}</h2>;
// };

// function areEqual(prevProps, nextProps) {
//   return prevProps.name === nextProps.name;
// }

// export default React.memo(Child, areEqual);