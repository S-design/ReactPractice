import { useEffect } from 'react';
import { runCalculations } from '../Util/practise';

const Prac = () => {
    useEffect(() => {
        runCalculations();
    }, []);
    return <div>Check console for calculation results.</div>;
}
export default Prac;