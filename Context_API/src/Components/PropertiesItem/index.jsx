// PropertiesItem

import { CounterProviderContext } from "../../context/Counter"

const PropertiesItem = () => {


    const [state, dispatch] = CounterProviderContext()

    return (
        <>
            <h1>Properties Item</h1>
            <hr />
            <button onClick={() => dispatch("-")}>Minus -</button>
            <button onClick={() => dispatch("+")}>Plus +</button>
        </>
    )
}

export default PropertiesItem