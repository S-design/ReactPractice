import {multiply} from './helperfunc';

class Calculator {
    num1: number;
    num2: number;
    num3: number;

    constructor(num1: number, num3: number) {
        this.num1 = num1;
        this.num2 = num1 +1;
        this.num3 = num3;
        
    }
    
    async Practice(): Promise<number> {
        const result = await multiply(this.num1, this.num3);
        return result;
    }
    divide(num1: number, num2: number): number {
        return num1 / num2;
    }

}
class AdvancedCalculator extends Calculator {
    override divide(num1: number, num2: number): number { if (num1 === 0) throw new Error('Division by zero');
        return super.divide(num1, num2);

    }
    incementNum3(): void {
        this.num3 += 1;
    }
    decrementNum3(): void {
        this.num3 -= 1;
    }
}
async function runCalculations(): Promise<void> {
    const calc = new AdvancedCalculator(6, 9);
    const mResult = await calc.Practice();
    console.log(`Multiplication Result: ${mResult}`);
    const dResult = calc.divide(10, 2);
    console.log(`Division Result: ${dResult}`);
    calc.incementNum3();
    console.log(`Incremented num3: ${calc.num3}`);
    calc.decrementNum3();
    console.log(`Decremented num3: ${calc.num3}`);

}
export { runCalculations }
