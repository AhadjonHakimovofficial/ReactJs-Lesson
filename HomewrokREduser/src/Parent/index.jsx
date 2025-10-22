import React, { useReducer } from 'react';
import Count1 from '../Child1/Count1';
import Count2 from '../Child1/Count2';
import Count3 from '../Child1/Count3';
import Count4 from '../Child1/Count4';
import Count5 from '../Child2/Count5';
import Count6 from '../Child2/Count6';
import Count7 from '../Child2/Count7';
import Count8 from '../Child2/Count8';

const reducer = (state, action) => {
    switch (action.type) {
        case 'add':
            return state + action.by;
        case 'subtract':
            return state - action.by;
        default:
            return state = 0;
    }
};

const Parentt = () => {
    const [state, dispatch] = useReducer(reducer, 0);

    return (

        <div style={{ textAlign: 'center' }}>
            <br />
            <h1 style={{ color: 'blue' }}>Counter: {state}</h1>
            <br />
            <hr />

            <h3>from Child1:</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <Count1 dispatch={dispatch} />
                <Count2 dispatch={dispatch} />
                <Count3 dispatch={dispatch} />
                <Count4 dispatch={dispatch} />
            </div>
            <br />
            <hr />
            <h3>from Child2:</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <Count5 dispatch={dispatch} />
                <Count6 dispatch={dispatch} />
                <Count7 dispatch={dispatch} />
                <Count8 dispatch={dispatch} />
            </div>
            <br />
            <hr />
            <br />
            <button style={{ padding: "10px" }} onClick={() => dispatch({ type: '' })}>Resert</button>
        </div>
    );
};

export default Parentt;
