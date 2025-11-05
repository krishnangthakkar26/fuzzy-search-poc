import React from "react";
import SearchBar from "./components/SearchBar";

const App = () => {
  return (
    <>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        minHeight: "100vh",
        paddingTop: "100px",
        background: "linear-gradient(to bottom right, #f5f0ff, #e0d7ff)",
      }}
    >
      <SearchBar />
    </div>
        </>
  );
};

export default App;
