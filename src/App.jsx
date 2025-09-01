import './styles/App.css';
import '/node_modules/bootstrap/dist/js/bootstrap.js';
import Display from './Components/Display';
import Buttons from './Components/Buttons';


function App() {
  return (
    <div>
      <h1 className='text-center'>JavaScript Calculator</h1>
      <div 
        style={{
          border: '2px solid grey',
          boxShadow: '0.2rem .3rem .5rem grey',
          width: 'fit-content'
        }}
        id="container"
        className ='
          bg-dark rounded-3 
          mx-auto mt-4
          px-3 pb-1 pt-3
        '
      >
        <Display />
        <Buttons />
      </div>
    </div>
  )
}

export default App