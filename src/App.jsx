import { useState } from "react";

const App = () =>
{
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState("");

  function CalculateBMI()
  {
    if (!height || !weight)
    {
        setResult("Please enter both height and weight!");
        return;
    }

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "normal weight";
    else if (bmi < 30) category = "over weight";
    else category = "obese";

    setResult(`Your BMI is ${bmi}: You are ${category}`);
  }
  
  return <div>
      {/* <CalculateBMI height = {height} weight = {weight}></CalculateBMI> */}
      <div className = "container">
        {/* Height */}
        <h1>BMI Calculator</h1>
        <label htmlFor="height">Height (cm)</label>
        <input type = "number" id = "height" placeholder = "e.g 170" value = {height} onChange={(e) => setHeight(e.target.value)}/>

        {/* Weight */}
        <label htmlFor="weight"> Weight (kg)</label>
        <input type="number" id = "weight" placeholder = "e.g. 65" value = {weight} onChange = {(e) => setWeight(e.target.value)}/>

        {/* Btn */}
        <button onClick = {CalculateBMI}>Calculate</button>

        {/* Result */}
        <div className = "result">{result}</div>
      </div>
    </div>;
};

export default App;