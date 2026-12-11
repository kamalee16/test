function Counter(){
Const [count,setCount]= useState(0); //count --is a variable setcount --is a function. 0 is the initial value for count
//to access a value of hook use a {} --{COUNT}
return(
    <div>
        <p>Count: {count}</p> to access a value of hook use a {} --{COUNT}
        <button onClick={()=> setCount(count +1)}> Increase</button> //
        <button onClick={()=> setCount(0)}> Reset</button>
    </div>
)
}

