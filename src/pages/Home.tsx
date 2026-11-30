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

  // console.warn(numArr);

  const handleMean = ()=>{
      if(numArr.length < 3){
        return alert('atleast add 3 numbers');
      }

      const filteredArr = numArr.filter((val)=>{
        const trimmed = val.trim();
        return trimmed !== '' && Number.isFinite(Number(trimmed));
      });

      //console.warn(filteredArr);

      if(filteredArr.length < 3){
          return alert('atleast add 3 numbers');
      }

      let sum=0;
      for(let i=0; i<filteredArr.length; i++){
          sum += Number(filteredArr[i]);
      }

      let mean = sum / filteredArr.length;
      let roundedMean = Math.round(mean);
      setMeanAverage(roundedMean);


      if(!Number.isFinite(mean)){
        alert('Not a number');

        setNum('');
        setNumArr([]);
        setMeanAverage(undefined);

        return ;
      }

      // const oddEven = meanAverage !== undefined && meanAverage % 2 === 0;
      setIsEven(Math.round(mean) % 2 === 0);

      return;



      // console.warn( meanAverage !== undefined && meanAverage % 2 === 0 );

      // return;


      // let isNumber = Number.isFinite(meanAverage) ? true : false;
      // console.warn(isNumber);
      
      // let oddEven = isNumber ? meanAverage % 2 === 0 : alert('Not a number');
      // setIsEven( oddEven );

      // return;
      

      //console.warn(mean);



      // let mean = Math.trunc(sum / numArr.length);

      // setIsEven(mean % 2 === 0);
      // setMeanAverage(mean);
      // return;
  }



  return (
    <div className="box" style={{ color: "black" }}>

     <div style={{
      display:'flex',
      gap:'1rem'
     }}>

         <input type="text" value={num} onChange={handleNumVal}  />


          <div>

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

          </div>

     </div>

      <br />

      <span style={{
        fontFamily:'monospace'
      }}>
        [ 
          { 
              numArr.filter((n)=>{
                  const trimmed = n.trim();
                  return trimmed !== '' && Number.isFinite(Number(n));
              }).join(', ')
            
            // numArr.join(', ') 
          } 
        ]
      </span>



      <div style={{
        paddingTop:'0.5rem'
      }}>

          { meanAverage !== undefined && (
            <p style={{
              display:'flex',
              gap:'0.3rem'
            }}>
              <span>
                { meanAverage }
              </span>


              <span>
                is
              </span>


              <span> { isEven ? 'Even' : 'Odd' } </span>
            </p>
        ) }

      </div>

    </div>
  );
}
