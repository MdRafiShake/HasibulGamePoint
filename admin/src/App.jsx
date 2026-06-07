import React from "react";
import { Outlet } from "react-router"; // must be react-router-dom

const App = () => {
  return (
    <div >
 

      <main>
        <Outlet />
      </main>

    </div>
  );
};

export default App;
