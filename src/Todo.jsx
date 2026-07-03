import "./App.css";
import { useEffect, useState } from "react";

function Todo() {
  const [data, setData] = useState([]);
  const [inputtext, setInputtext] = useState("");

  console.log(data);

  function handleSubmit() {
    setData((prev) => [...prev, inputtext]);
    setInputtext("");
  }
  function handleDelete(item) {
    console.log(item);
    let newArray = data.filter((value) => {
      return item !== value;
    });
    setData(newArray);
  }
  return (
    <div className="App">
      <header className="App-header">
        <input
          onChange={(e) => setInputtext(e.target.value)}
          value={inputtext}
          className="main"
          onKeyDown={(e)=>{
            if(e.key =="Enter"){
              handleSubmit()
            }
          }}
        />
        <button onClick={handleSubmit}>Submit</button>
        <ol className="oltag">
          {data.map((item, index) => {
            return (
              <li key={`${item}-${index}`} className="todo-item">
                {item}
                <button
                  className="delete-btn"
                  onClick={() => {
                    handleDelete(item);
                  }}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </header>
    </div>
  );
}

export default Todo;

