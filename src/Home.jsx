import React,{useContext} from "react";
import UserContext from "./UserContext";

function Home() {
  const user = useContext(UserContext);
  return <div>Home {user}</div>;
}

export default Home;
