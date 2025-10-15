import {useState} from 'react';
function App()
{
  const [num,setNum] = useState(0);
   
  function getNumber(event)
  {
    setNum(event.target.value); 
  }
  let value = 1;
  let num1 = parseInt(num);
  for(let i=1;i<=num1;i++)
  {
    value = (value * i); 
  }
  
  return (
    <div>
      <h1>Factorial</h1>
      <input type="number" onChange={getNumber}></input>
      <h1>{value
        }</h1>
    </div>
  );
}
export default App;