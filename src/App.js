import React from "react";
import Posts from "./components/Posts";
import Comments from "./components/Comments";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container mt-4">
      <Posts />
      <hr />
      <Comments />
    </div>
  );
}

export default App;

