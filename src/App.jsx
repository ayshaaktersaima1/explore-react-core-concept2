import './App.css'
import Batsman from './Batsman';
import Counter from './counter';

function App() {

  function handleClick() {
    alert('im clicked')
  }
  const handleAdd = (num) => {
    const newNum = num + 10;
    alert(newNum)
  }

  return (
    <>
      <h3>React vite</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handlebtn() {
        alert('hey')
      }} >Click me</button>

      <button onClick={() => handleAdd(10)}>Button3</button>
    </>
  )
}

export default App
