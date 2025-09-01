import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { actions } from '../features/displaySlice';

const opRegex = /[÷x\+-]/;

const Display = () => {

    const {operation, result, lastInput} = useSelector(state => state.display);
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(actions.setLastInput(
            operation.includes('=')
            ? result
            : operation.at(-1) 
                ? getLastInput(operation) : '0'
        ))
    }, [operation, result])

    return (
        <div 
            style={{width:'15rem', minHeight:'7rem'}} 
            className='
                align-content-end 
                text-white text-end 
                p-2 rounded-3 mb-3
            '
        >
            <div id="current-op">{operation}</div>
            <h3  id="display">{lastInput}</h3>
        </div>
    )
}

function getLastInput(str){
    if(opRegex.test(str.at(-1))){
        return str.at(-1)
    }
    if(str.at(-1) == 'N'){
        return 'NaN'
    }
    
    let lastInput = '';
    for(let i=str.length - 1; i > -1; i--){
        if(isNaN(str[i]) && str[i]!= '.'){
            break;
        }
        lastInput = str[i] + lastInput;
    }
    return lastInput;
}


export default Display