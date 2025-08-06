import { useReducer, type ReactNode } from "react"

const initState ={
  count:0
}
const enum REDUCER_ACTION_TYPE {
  INCREMENT,
  DECREMENT
}
type ReducerAction = {
  type:REDUCER_ACTION_TYPE
}
const reducer = (state: typeof initState , action:ReducerAction):typeof
initState => {
  switch(action.type){
    case REDUCER_ACTION_TYPE.DECREMENT:
      return{...state , count: state.count - 1}
    case REDUCER_ACTION_TYPE.INCREMENT:
      return{...state , count: state.count + 1}
    default:
       throw new Error() 
  }
}
type childrenType ={
  children: (num:number) => ReactNode
}
const CounterUseReducer = ({children}:childrenType) => {
  const [state , dispatch] = useReducer(reducer , initState)
  const increment = () => dispatch({type:REDUCER_ACTION_TYPE.INCREMENT})
  const decrement = () => dispatch({type:REDUCER_ACTION_TYPE.DECREMENT})
  return (
    <div>
      <h2>{children(state.count)}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}

export default CounterUseReducer