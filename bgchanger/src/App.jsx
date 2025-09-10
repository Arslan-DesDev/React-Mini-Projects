import { useState} from "react"
function App() {
  const [color,setColor ] = useState("olive")

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      
      <div
        className="flex flex-wrap justify-between gap-3
       shadow-lg bg-white px-3 py-3 rounded-3xl"
      >
        
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "red" }}
          onClick={() => setColor("red")}
        >
          Red
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "green" }}
          onClick={() => setColor("green")}
        >
          Green
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "blue" }}
          onClick={() => setColor("blue")}
        >
          Blue
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "black" }}
          onClick={() => setColor("black")}
        >
          Black
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "olive" }}
          onClick={() => setColor("olive")}
        >
          Olive
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "gray" }}
          onClick={() => setColor("gray")}
        >
          Gray
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "yellow" }}
          onClick={() => setColor("yellow")}
        >
          Yellow
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "Pink" }}
          onClick={() => setColor("pink")}
        >
          Pink
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
          style={{ backgroundColor: "purple" }}
          onClick={() => setColor("purple")}
        >
          Pruple
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-gray-600 shadow-lg"
          style={{ backgroundColor: "lavender" }}
          onClick={() => setColor("lavender")}
        >
          Lavender
        </button>
        <button
          className="outline-none px-4 py-1 rounded-full text-gray-500 shadow-lg"
          style={{ backgroundColor: "white" }}
          onClick={() => setColor("white")}
        >
          White
        </button>
      </div>
    </div>
  );
}

export default App
