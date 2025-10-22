import React from 'react';

const Count2 = ({ dispatch }) => {

    const Get = (isMinus) => {
        if (isMinus === '-') {
            dispatch({ type: 'subtract', by: 2 });
        } else {
            dispatch({ type: 'add', by: 2 });
        }
    };

    const btnStyle = {
        padding: '12px 18px',
        border: 'none',
        backgroundColor: 'blue',
        margin: '10px',
        color: '#FFF',
        borderRadius: '6px',
        fontFamily: 'sans-serif',
        boxShadow: '3px 3px 10px #000',
        cursor: 'pointer',
    };

    return (
        <>
            <button style={btnStyle} onClick={() => Get('-')}>
                -2 Minus
            </button>
            <button style={btnStyle} onClick={() => Get('+')}>
                +2 Plus
            </button>
        </>
    );
};

export default Count2;
