import React, { useReducer } from 'react'

const ReduserCom = () => {

    const reduser = (state, action) => {
        const { IsPlus, By } = action;
        switch (IsPlus) {
            case "-":
                return state - By
            case "+":
                return state + By
            default:
                return state = 0
        }
    }



    const [state, dispatch] = useReducer(reduser, 0)

    return (
        <>
            <h1>Caunter {state}</h1>
            <br />
            <br />
            <hr />


            <button style={{ padding: "10px", margin: "5px" }} onClick={() => dispatch({ IsPlus: "-", By: 1 })}>Minus - </button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={() => dispatch({ IsPlus: "+", By: 1 })}>Plus + </button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={() => dispatch({ IsPlus: "-", By: 5 })}>Minus - 5 </button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={() => dispatch({ IsPlus: "+", By: 5 })}>Plus + 5  </button>
            <button style={{ padding: "10px", margin: "5px" }} onClick={() => dispatch({ IsPlus: null, By: "" })}> Resert </button>

        </>
    )
}

export default ReduserCom