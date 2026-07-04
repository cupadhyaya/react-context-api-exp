import { useState } from "react";
import UserContext from "./UserContext";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <UserContext.Provider value="appu">
      <Home />
      <About />
    </UserContext.Provider>
  );
}

export default App;
