import {useState} from 'react';
function MaxNumber()
{
    const [num1,setNum1] = useState("0");
    const [num2,setNum2] = useState("0");
    const [num3,setNum3] = useState("0");
    const [maxNumber,setMax] = useState("");
    function takeNum1(event)
    {
        setNum1(event.target.value);
    }
    function takeNum2(event)
    {
        setNum2(event.target.value);
    }
    function takeNum3(event)
    {
        setNum3(event.target.value);
    }
    function handleonSubmit(event)
    {
        event.preventDefault();
        if (num1,num2,num3 !== 0)
        {
            let m = num1;
            if (m <= num2)
            {
                m=num2;
            }
            if(m<=num3)
            {
                m=num3;
            }
            setMax(m);
        }
    }
    return (
        <div>
            <h1>Max Numbers </h1>
            <form onSubmit={handleonSubmit}>
                <input onChange = {takeNum1} value={num1} type="number"></input>
                <input onChange = {takeNum2} value={num2} type="number"></input>
                <input onChange = {takeNum3} value={num3} type="number"></input>
                <h1>{maxNumber}</h1>
            <button type="submit">GetMax</button>
            
            </form>
         </div>
    );
}
export default MaxNumber;