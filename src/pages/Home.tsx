import { useState, type ChangeEvent } from "react";

import '../styles/home.scss';

export default function Home() {

  const [ num, setNum ] = useState<string>('');
  const [ numArr, setNumArr ] = useState<string[]>([]); 
  
  const [ meanAverage, setMeanAverage ] = useState<number | undefined>(undefined);

  const [ isEven, setIsEven ] = useState<boolean>();

  const handleNumVal = (e: ChangeEvent<HTMLInputElement>)=>{
      const value = e.currentTarget.value;
      setNum(value);
  }

  console.warn(numArr);

  const handleMean = ()=>{
      if(numArr.length < 3){
        return alert('atleast add 3 numbers');
      }

      let sum=0;
      for(let i=0; i<numArr.length; i++){
          sum += Number(numArr[i]);
      }

      let mean = Math.trunc(sum / numArr.length);

      setIsEven(mean % 2 === 0);
      setMeanAverage(mean);
      return;
  }



  return (
    <div className="box" style={{ color: "black" }}>

      <input type="text" value={num} onChange={handleNumVal}  />
      <button onClick={()=>{

        if(num !== undefined && num !== ''){
          // setNumArr((prev)=>[...prev, num]);

          setNumArr((prev)=>[...prev, num]);
          setNum('');

          return;
        }

        return alert('add a number');

      }}> add </button>

      <button onClick={handleMean}> mean </button>

      {/* <span> num: { numArr } </span> */}

      <button onClick={()=>{
        setNum('');
        setNumArr([]);
        setMeanAverage(undefined);
      }}> reset </button>

      <br />

      <span>
        [ { numArr.join(', ') } ]
      </span>



      <br />

      
      { meanAverage !== undefined && (
          <p>
            <span>
              { meanAverage }
            </span>

            <br />

            <span> { isEven ? 'Even' : 'Odd' } </span>
          </p>
      ) }

    </div>
  );
}
