import "./styles.css";
import { useState, useEffect } from "react";
import { Loader } from "react-feather";
import UserDetails from "./UserDetails";

const App = () => {
  const [data, setData] = useState({});
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const request = await fetch("https://randomuser.me/api/");
        const { results } = await request.json();
        setData(results[0]);
      } catch(e){
          console.log(e);
      }
    }
    fetchData();
  }, [])

  return (
    <div className="App">
      {console.log(data)}
      <UserDetails />
    </div>
  );
};

export default App;
