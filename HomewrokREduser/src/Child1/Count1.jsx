import React from 'react';

const Count1 = ({ dispatch }) => {

    const Get = (isMinus) => {
        if (isMinus === '-') {
            dispatch({ type: 'subtract', by: 1 });
        } else {
            dispatch({ type: 'add', by: 1 });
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
                -1 Minus
            </button>
            <button style={btnStyle} onClick={() => Get('+')}>
                +1 Plus
            </button>
        </>
    );
};

export default Count1;
