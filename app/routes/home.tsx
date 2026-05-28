import {useState, useEffect} from "react";
import { Link } from "react-router";

export default function Home() {
  const [text, setText] = useState("");
  useEffect(()=>{
    fetch("http://localhost:3000/ping")
      .then(response=>{
        return response.text();
      }).then(setText);
  }, [])

  return <div>
    {text}
    <Link to="/page-two">Page Two</Link>
  </div>;
}
