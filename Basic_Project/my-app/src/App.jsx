import { useState } from 'react';
function App() {
  const name = "Mark";
  const [age, setAge] = useState(25);

  function AddAge() {
    setAge(age + 1);
  }
  function SubtractAge() {
    setAge(age - 1);
  }
  function ResetAge() {
    setAge(0);
  }

  return (
    <>
      <h1>สวัสดีครับผมชื่อ {name}</h1>
      <h2>อายุ {age}</h2>
      <button onClick={()=>(setAge(age + 1))}>เพิ่มอายุ</button>
      <button onClick={()=>(setAge(age - 1))}>ลดอายุ</button>
      <button onClick={() => setAge(25)}>Reset</button>
    </>
  );
}

export default App;
