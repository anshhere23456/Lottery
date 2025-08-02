import './App.css';
import Lottery from './Lottery';
import { sum } from "./helper";

console.log("App component loaded");

function App() {

  let winCondition = (ticket) =>{
    return sum(ticket) === 15;
  }

  return (
    <>
      <Lottery n={3} winCondition= {winCondition} />
    </>
  );
}

export default App;
