import { useState, useCallback, useEffect, useRef } from "react";

export default function App() {
  const [lentgh, setlentgh] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null)
  const copypassword= useCallback(()=>{
    window.navigator.clipboard.writeText(password)
  },[password])
  const passwordgenrator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "?!@#$%^&?";
    for (let i = 1; i <= lentgh; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    
    }
    setPassword(pass);
  }, [lentgh, numberAllowed, charAllowed, setPassword]);
  useEffect (()=>{
    passwordgenrator()
  },[lentgh,numberAllowed,charAllowed,passwordgenrator])
  return (
    <>
      <div className="w-full max-w-md mx-auto  shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700">
        <h1 className="text-white text-center my-3 pt-2 ">
          Password Generator
        </h1>
        <div className="flex shadow rounded-lg bg-white  overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1  px-3"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            className="outline-none text-white bg-blue-700 text white px-3 py-0.5 shrink-0 transition transform active:scale-90 hover:scale-105"
            onClick={copypassword}
          >
            copy
          </button>
        </div>
        <div className="flex test-sm gap-x-2">
          <div className="flex items-centre gap-x-1">
            <input
              type="range"
              min={8}
              max={20}
              value={lentgh}
              className="cursor-pointer"
              onChange={(e) => {
                setlentgh(e.target.value);
              }}
            />
            <label>Lentgh: {lentgh}</label>
          </div>
          <div className="flex items-centre gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setnumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-centre gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setcharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Characters</label>
          </div>
        </div>
      </div>
      
    </>
  );
}
