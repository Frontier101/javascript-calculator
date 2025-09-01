import { buttons } from '../assets/buttons'
import useInput from '../hooks/useInput';


const Buttons = () => {
    
    const handleClick = useInput();

    return (
        <ul id="buttons-container" 
            className='list-unstyled ps-1'
        >{
            buttons.map(btn=>(
                <li key={btn.id}>
                    <button
                        id={btn.id}
                        className='
                            btn btn-secondary 
                            rounded-circle
                        '
                        style={{
                            width:'3rem',
                            height:'3rem',
                            fontSize:'1.1rem'
                        }}
                        onClick={
                            e => handleClick(e.target.textContent)
                        }
                    >
                        {btn.key}
                    </button>
                </li>
            ))
        }</ul>
    )
}

export default Buttons