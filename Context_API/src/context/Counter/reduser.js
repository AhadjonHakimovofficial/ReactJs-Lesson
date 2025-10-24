export const initialState= 0 

const reduser = (state, action) => {
    if (action === "-") return state - 1
    else if (action === "+") return state + 1
    else return state
}


export default reduser;