import React from "react";

const Child = React.memo((props) => {
  console.log("Child component rendered");

  return (
    <div>
      <h2>Hello {props.name}</h2>
    </div>
  );
});

export default Child;