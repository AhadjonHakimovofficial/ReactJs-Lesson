import { CounterProviderContext } from "../../context/Counter"


const HomeItem = () => {

    const [state, dispatch] = CounterProviderContext()

    return (
        <h1>HomeItem {state}</h1>
    )
}

export default HomeItem