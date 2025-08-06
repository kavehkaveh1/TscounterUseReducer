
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

const CounterUseReducer = () => {
  return (
    <div>CounterUseReducer</div>
  )
}

export default CounterUseReducer