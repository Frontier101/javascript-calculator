export class Operand {
    constructor (number, operator){
        this.number = +number;
        this.operator = operator;
    }
    operate (operand){
        switch(this.operator){
            case '÷' :
                this.number = 
                    this.number / operand.number;
                break;
            case 'x' :
                this.number = 
                    this.number * operand.number;
                break;
            case '+' :
                this.number = 
                    this.number + operand.number;
                break;
            case '-' :
                this.number = 
                    this.number - operand.number;
                break;
            default:
        }
        this.operator = operand.operator;
    }
} 