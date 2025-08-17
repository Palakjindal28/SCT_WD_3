// import React, { useState } from 'react'
// import { Data } from './Data';

// const Quiz = () => {
//   const [data, setData] = useState(Data)
//   const [index, setIndex] = useState(0)
//   const [score, setScore] = useState(0)
//   const [selected, setSelected] = useState("")   
//   const [finished, setFinished] = useState(false) 

//   const next = () => {
//     if (finished) {
//       window.location.reload();
//       return;
//     }

//     if (index < data.length - 1) {
//       if (selected === data[index].ans) {
//         setScore(score + 1);
//       }
//       setIndex(index + 1);

//       setSelected("");
//       const checked = document.querySelectorAll(".checkedValue");
//       checked.forEach((curVal) => (curVal.checked = false));
//     } else {
//       const final = score + (selected === data[index].ans ? 1 : 0);

//       document.querySelector(".score").innerHTML =
//         `<p>Your Score is: ${final} / ${data.length}</p>`;
//       document.querySelector(".quiz").innerHTML = "";

//       const nextBtn = document.querySelector('#next'); 
//       nextBtn.innerHTML = "Play Again";

//       setFinished(true);
//     }
//   }

//   const handleInput = (event) => {
//     setSelected(event.target.value);
//   }

//   return (
//     <div className='container'>
//       <div className='quiz'>
//         <div>
//           <h1>Q: {data[index].q}</h1>
//         </div>
//         <div className='option'>
//           <input name='select' type='radio' onChange={handleInput}
//                  className='checkedValue' value={data[index].a} />
//           <p>A: {data[index].a}</p>
//         </div>
//         <div className='option'>
//           <input name='select' type='radio' onChange={handleInput}
//                  className='checkedValue' value={data[index].b} />
//           <p>B: {data[index].b}</p>
//         </div>
//         <div className='option'>
//           <input name='select' type='radio' onChange={handleInput}
//                  className='checkedValue' value={data[index].c} />
//           <p>C: {data[index].c}</p>
//         </div>
//         <div className='option'>
//           <input name='select' type='radio' onChange={handleInput}
//                  className='checkedValue' value={data[index].d} />
//           <p>D: {data[index].d}</p>
//         </div>
//       </div>

//       <div className='score'></div>

//       <div className='btns'>
//         <button id="next" onClick={next}>
//           Next
//         </button>
//       </div>
//     </div>
//   )
// }

// export default Quiz;


import React, { useState } from 'react'
import { Data } from './Data';

const Quiz = () => {
  const [data, setData] = useState(Data)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState("")   
  const [finished, setFinished] = useState(false) 
  const [start, setStart] = useState(false) 

  const startQuiz = () => {
    setStart(true);
  }

  const next = () => {
    if (finished) {
      window.location.reload();
      return;
    }

    if (index < data.length - 1) {
      if (selected === data[index].ans) {
        setScore(score + 1);
      }
      setIndex(index + 1);

      setSelected("");
      const checked = document.querySelectorAll(".checkedValue");
      checked.forEach((curVal) => (curVal.checked = false));
    } else {
      const final = score + (selected === data[index].ans ? 1 : 0);

      document.querySelector(".score").innerHTML =
        `<p>Your Score is: ${final} / ${data.length}</p>`;
      document.querySelector(".quiz").innerHTML = "";

      const nextBtn = document.querySelector('#next'); 
      nextBtn.innerHTML = "Play Again";

      setFinished(true);
    }
  }

  const handleInput = (event) => {
    setSelected(event.target.value);
  }

  return (
    <div className='container'>
      {!start ? (
        <div className="start-screen">
          <h1>Welcome to the Quiz!</h1>
          <button onClick={startQuiz}>Play Quiz</button>
        </div>
      ) : (
        <>
          <div className='quiz'>
            <div>
              <h1>Q: {data[index].q}</h1>
            </div>
            <div className='option'>
              <input name='select' type='radio' onChange={handleInput}
                     className='checkedValue' value={data[index].a} />
              <p>A: {data[index].a}</p>
            </div>
            <div className='option'>
              <input name='select' type='radio' onChange={handleInput}
                     className='checkedValue' value={data[index].b} />
              <p>B: {data[index].b}</p>
            </div>
            <div className='option'>
              <input name='select' type='radio' onChange={handleInput}
                     className='checkedValue' value={data[index].c} />
              <p>C: {data[index].c}</p>
            </div>
            <div className='option'>
              <input name='select' type='radio' onChange={handleInput}
                     className='checkedValue' value={data[index].d} />
              <p>D: {data[index].d}</p>
            </div>
          </div>

          <div className='score'></div>

          <div className='btns'>
            <button id="next" onClick={next}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Quiz;
