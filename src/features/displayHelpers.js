
import { Operand } from "../classes/operand";

const opRegex = /[÷x\+-]/g;

// function that returns all the current operators in the current operation
export function opsIdx(str){
    let indexes = [];
    for(let i=1; i<str.length; i++) {
        if(opRegex.test(str[i]) && str[i-1] != 'e'){    // excluding exponential number
            indexes.push(i); 
        }
    }
    return indexes;
}

// function that breaks current operation into an
// array of operands and their correspondent operators
export function currentOps(str){
    let currOp = [];
    let i = 0;
    for(const index of opsIdx(str)){
        let num = str.slice(i,index);
        currOp.push(new Operand(num, str[index]));
        i = index + 1;
    }
    let lastNum = str.slice(i, str.length);
    if(lastNum !== ''){
        currOp.push(new Operand(lastNum, ''));
    }
    
    console.log(currOp);
    return currOp;
}

// algo that calculates an operation by calculating priority
// operations first then calculates the rest of the operation
export function calculate(arr){
    let hasPriorities = true;
    while(hasPriorities){
        hasPriorities = false;
        for(let i = 0; i<arr.length -1; i++){
            if(
                arr[i].operator !== 'x' && 
                arr[i].operator !== '÷'
            ) continue;

            arr[i].operate(arr[i+1]);
            arr.splice(i+1, 1);

            hasPriorities = true;
            break;
        }
    }
    if(arr.length === 1) 
        return arr[0].number;

    let lastResult = arr[0];
    let i = 1;
    while(i < arr.length){
        lastResult.operate(arr[i]);
        i++;
    }
    return lastResult.number;
}