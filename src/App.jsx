import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [numberOfgradient, setNumberOfGradient] = useState(20);
  const [gradientArray, setGradientArray] = useState([]);
  const [typeOfGradient, setTypeOfGradient] = useState("linear");
  let randomNumber = Math.floor(Math.random() * (255 + 1));
  let randomDegree = Math.floor(Math.random() * (360 + 1));
  // background-image: linear-gradient(direction, color-stop1, color-stop2, ...);

  function gradientGenerator(totalNumberOfgradient) {
    if(totalNumberOfgradient >=500) return
    const gradientColors = [];
    for (let i = 1; i <= numberOfgradient; i++) {
      let randomNumber1 = Math.floor(Math.random() * (255 + 1));
      let randomNumber2 = Math.floor(Math.random() * (255 + 1));
      let randomNumber3 = Math.floor(Math.random() * (255 + 1));

      let randomNumber4 = Math.floor(Math.random() * (255 + 1));
      let randomNumber5 = Math.floor(Math.random() * (255 + 1));
      let randomNumber6 = Math.floor(Math.random() * (255 + 1));

      let randomDegree = Math.floor(Math.random() * (360 + 1));
      if (typeOfGradient === "linear") {
        let colorCode = `linear-gradient(${randomDegree}deg, rgb(${randomNumber1} ${randomNumber2} ${randomNumber3}), rgb(${randomNumber4} ${randomNumber5} ${randomNumber6}))`;
        // let colorCode = `linear-gradient(${randomDegree},${randomNumber1} ,${randomNumber2} )`;
        gradientColors.push(colorCode);
      } else {
        let colorCode = `radial-gradient(circle,rgb(${randomNumber1} ${randomNumber2} ${randomNumber3}) ,rgb(${randomNumber4} ${randomNumber5} ${randomNumber6}) )`;
        // let colorCode = `linear-gradient(${randomDegree},${randomNumber1} ,${randomNumber2} )`;
        gradientColors.push(colorCode);
      }
    }
    setGradientArray([...gradientColors]);
  }

  useEffect(() => {
    gradientGenerator(numberOfgradient);
  }, [numberOfgradient, typeOfGradient]);

  const handleTailwindCopyCliplboard = (gradientValue) => {
    // bg-[linear-gradient(273deg,_rgb(146_241_206),_rgb(52_64_236))]
    // bg-[linear-gradient(170deg, rgb(213 2 176), rgb(34 139 60))]

    const gradientClipBoardText = `bg-[${gradientValue.replaceAll(" ", "_")}]`;
    navigator.clipboard.writeText(gradientClipBoardText);
    toast.success("Copy Clipboard");
  };

  const handleCSSCopyCliplboard = (gradientValue) => {
    const gradientClipBoardText = `background: ${gradientValue};`;
    navigator.clipboard.writeText(gradientClipBoardText);
    toast.success("Copy Clipboard");
  };

  console.log("gridainr array", numberOfgradient, gradientArray.length);

  return (
    <div>
      <div className="px-6 py-3 bg-slate-200 flex gap-4 justify-center items-center ">
        <h1 className="text-4xl font-bold">🎨Gradient Generator🖌️</h1>
        <input
          type="number"
          onChange={(e) => {
            if (e.target.value >= 20) {
              setNumberOfGradient(Number(e.target.value));
            }
            if (e.target.value >= 500) {
              toast.error("Set Limit of gradient to 500 to avoid unceccessry rendering" ,{position : "top-right"});
            }
          }}
          value={numberOfgradient}
          min={20}
          className="px-3 py-2 text-xl font-medium w-28 outline-none border border-slate-400 rounded-md"
        />
        <select
          name=""
          id=""
          className="cursor-pointer px-3 py-2 text-xl font-medium outline-none border border-slate-400 rounded-md"
          onChange={(e) => setTypeOfGradient(e.target.value)}
        >
          <option value="linear">linear</option>
          <option value="radial">radial</option>
        </select>

        <button
          onClick={() => gradientGenerator()}
          className="bg-blue-600 text-xl font-semibold text-white rounded-lg px-5 py-2 cursor-pointer  "
        >
          Re-generate color
        </button>
      </div>

      <div className="flex flex-wrap justify-evenly gap-5 mt-4">
        {gradientArray.map((gradient, i) => {
          return (
            <div
              key={i}
              className="h-64 w-64 rounded-lg relative"
              style={{ background: gradient }}
            >
              <div className="flex gap-2 absolute bottom-2 right-2">
                <button
                  onClick={() => handleTailwindCopyCliplboard(gradient)}
                  className="bg-white text-sm px-3 py-0.5 font-medium  rounded-lg  shadow-2xl border border-slate-100 cursor-pointer
                  "
                >
                  tailwind
                </button>
                <button
                  onClick={() => handleCSSCopyCliplboard(gradient)}
                  className="bg-white text-sm px-3 py-0.5 font-medium  rounded-lg cursor-pointer shadow-2xl"
                >
                  CSS
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Toaster />
    </div>
  );
}

export default App;
