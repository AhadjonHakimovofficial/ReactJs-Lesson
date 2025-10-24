import React, { createContext, useContext, useReducer } from "react";
import reduser, { initialState } from "./reduser";

const CounterProvider = createContext()

export const CounterProviderContext = () => useContext(CounterProvider) 

const CounterContext = ({ children }) => {



    const data = useReducer(reduser, initialState)

    return <CounterProvider.Provider value={data}> {children}</CounterProvider.Provider>
}
export default CounterContext







// Context API created
// 1. Create Context
// 2. Provider
// 3. Permission
// 4. useContetx 