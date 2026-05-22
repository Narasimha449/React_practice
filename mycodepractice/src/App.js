import React ,{useState,useEffect} from 'react';
import './App.css';
import ExampleUseState from './components/reactHooks/ExampleUseState';
function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');

  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Hello, React! </h1>
        <p>You clicked {count} times</p>
        <button onClick={() => setCount(count + 1)}>
          Click me
        </button>
        <ExampleUseState />
      </header>
    </div>
  );
}

export default App;
