import React, { useContext } from "react";
import UserContext from "./UserContext";

function About() {
  const user = useContext(UserContext);
  console.log(user);
  return <div>About {user}</div>;
}

export default About;
