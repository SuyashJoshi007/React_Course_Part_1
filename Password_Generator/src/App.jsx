import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(12);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const passwordRef = useRef(null); // useRef for copying

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()-_=+[]{}|;:,.<>/?`~";

    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, numAllowed, charAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  // Copy to clipboard using useRef
  const copyToClipboard = useCallback(() => {
    passwordRef.current?.select();                      // highlight
    passwordRef.current?.setSelectionRange(0, 50);      // mobile support

    navigator.clipboard.writeText(passwordRef.current.value);

    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  },[password]);

  return (
    <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-purple-900 via-black to-gray-900 px-4">

      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-8 text-white relative">

        <h1 className="text-4xl font-bold text-center mb-6 drop-shadow-lg tracking-wide">
          Password Generator
        </h1>

        {/* Password box */}
        <div className="bg-black/40 border border-white/20 rounded-xl flex items-center px-4 py-3 shadow-inner mb-6 relative">
          <input
            type="text"
            value={password}
            ref={passwordRef}                   // <--- useRef applied here
            className="flex-1 bg-transparent outline-none text-lg font-mono tracking-wide text-white"
            readOnly
          />

          <button
            onClick={copyToClipboard}
            className="bg-linear-to-r from-blue-600 to-blue-800 px-4 py-2 rounded-lg font-semibold shadow-lg hover:scale-105 transition"
          >
            Copy
          </button>

          {copied && (
            <span className="absolute -top-7 right-4 text-green-400 text-sm animate-pulse">
              Copied!
            </span>
          )}
        </div>

        {/* Length slider */}
        <div className="mb-6">
          <label className="block mb-1 font-semibold">Length: {length}</label>
          <input
            type="range"
            min="6"
            max="32"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full cursor-pointer accent-purple-500"
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-3 mb-8">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={numAllowed}
              onChange={() => setNumAllowed((prev) => !prev)}
              className="w-5 h-5 accent-purple-500"
            />
            <span>Include Numbers</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="w-5 h-5 accent-purple-500"
            />
            <span>Include Special Characters</span>
          </label>
        </div>

        {/* Generate button */}
        <button
          onClick={passwordGenerator}
          className="w-full bg-linear-to-r from-green-600 to-green-800 py-3 rounded-xl text-lg font-bold shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
        >
          Generate New Password
        </button>

      </div>
    </div>
  );
}

export default App;
