import { createSlice } from "@reduxjs/toolkit";
import { currentOps, calculate, opsIdx } from "./displayHelpers";

const opRegex = /[÷x\+-]/g;

// determines if a new operation is about to start
function isStartNew(state, newOp){
    if(state.operation.includes('=')){
        state.operation = newOp;
        state.result = '';
        return true;
    }
    return false;
}

const displaySlice = createSlice({
    name:'display',
    initialState:{
        operation: '',
        lastInput:'0',
        result:'',
    },
    reducers:{
        setLastInput:(state, action)=>{
            state.lastInput = action.payload;
        },
        addDigit:(state, action)=>{
            if(isStartNew(state, action.payload)){
                return;
            }
            if(state.operation != '0'){
                state.operation += action.payload;
                return;
            }
            if(+action.payload == 0){
                return;
            }
            state.operation = action.payload;
        },
        addDecimal:(state)=>{
            if(isStartNew(state, state.result+'.')){
                return;
            }
            const isStart = (
                !state.operation.length ||
                opRegex.test(state.lastInput)
            )
            // check if it's the start of a new number
            if(isStart){
                state.operation += '0.';
                return;
            }
            state.operation += '.'
        },
        addOperator:(state, action)=>{
            if(isStartNew(
                state, 
                state.result + action.payload
            )){
                return;
            }
            // operation not empty
            if(state.operation.at(-1)){
                const isNeg = (
                    action.payload == '-' && 
                    state.operation.at(-1) != '-'
                )
                // allow adding minus after other operators 
                if(isNeg){
                    state.operation += action.payload;
                    return;
                }

                // add operator only if there are no operator before it
                isNaN(state.operation.at(-1))
                ? isNaN(state.operation.at(-2)) 
                    ? state.operation = (
                        state.operation.slice(0, -2) + 
                        action.payload
                    )
                    : state.operation = (
                        state.operation.slice(0, -1) + 
                        action.payload
                    )
                : state.operation += action.payload
            }
            
        },
        calculateOperation:(state)=>{
            // remove operator at the end of the operation
            if(isNaN(state.operation.at(-1))){
                state.operation = state.operation.slice(0, -1);
            }
            const op = currentOps(state.operation);
            state.result = calculate(op).toString();
            state.operation += '='+ state.result;
        },
        clear:(state)=>{
            state.operation = '';
            state.result = '';
        },
        deleteLastInput:(state)=>{
            // delete the whole operation if the lastInput is NaN
            if(state.lastInput == 'NaN'){
                state.operation = '';
                return;
            }
            if(isStartNew(
                state, 
                state.operation
                .replace('='+state.result, '')
            )){
                return;
            }
            state.operation = state.operation.slice(0, -1);
        },
        percentage:(state)=>{
            let op = state.operation;
            // do nothing if the lastInput is not a number
            if(isNaN(op.at(-1))) return;

            if(isStartNew(
                state, 
                (+state.result / 100).toString()
            )){
                return;
            }

            const lastIdx = opsIdx(op).at(-1)
            const lastNum = op.slice(lastIdx+1)
            const percent = +lastNum / 100;
            state.operation = op.slice(0, lastIdx + 1) + percent.toString();
        }
    }
})

export const actions = displaySlice.actions;
export default displaySlice.reducer;

