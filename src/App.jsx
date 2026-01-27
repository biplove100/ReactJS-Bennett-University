import './App.css'
import MyComponent from './MyComponent.jsx';
import { ArrayPhones } from './data.js'

function App() {
  return (
    <>
      <MyComponent
        phone={ArrayPhones[0]}
      />
      <MyComponent
        phone={ArrayPhones[1]}
      />
      <MyComponent
        phone={ArrayPhones[2]}
      />
    </>
  )
}

export default App