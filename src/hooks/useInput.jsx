import { useDispatch, useSelector } from "react-redux";
import { actions } from "../features/displaySlice";
import { useEffect } from "react";

// operators regex
const opRegex = /\+|\-|x|÷/;

export default function useInput(){
    const { operation , lastInput} = useSelector(state => state.display);
    const dispatch = useDispatch();

    // map for different edge cases
    const edgeCasesMap = new Map([
        ['=', ()=> {
            if(!operation.includes('=')){
                dispatch(actions.calculateOperation())
            }
        }],
        ['.', ()=> {
            if(!lastInput.includes('.')){
                dispatch(actions.addDecimal())
            }
        }],
        ['AC', ()=> dispatch(actions.clear())],
        ['del', ()=> dispatch(actions.deleteLastInput())],
        ['%', ()=> dispatch(actions.percentage())],
    ])

    function handleClick(c){
        // Edge cases
        // avoid consecutive zeros
        const isDbZeros = (c == '00') && 
            (!+operation.at(-1) || operation.includes('=')) 

        if(isDbZeros) c = '0'
        
        if(edgeCasesMap.has(c)){
            edgeCasesMap.get(c)();
            return;
        }

        // if operator is entered
        if(opRegex.test(c)){
            dispatch(actions.addOperator(c));
            return;
        }
        // if a number is entered
        if(!isNaN(c)){
            dispatch(actions.addDigit(c));
            return;
        }
    }

    // add keyboard keys feature
    useEffect(()=>{
        function handleKeyDown(e){
            let key;
            switch(e.key){
                case 'Backspace':
                    key = 'del';
                    break;
                case 'c':
                    key = 'AC';
                    break;
                case '*':
                    key = 'x';
                    break;
                case '/':
                    key = '÷';
                    break;
                default:
                    key = e.key;
            }
            handleClick(key)
        }
        window.addEventListener('keydown', handleKeyDown)
        return ()=>(
            window.removeEventListener('keydown', handleKeyDown)
        )
    },[handleClick])

    return handleClick;
}