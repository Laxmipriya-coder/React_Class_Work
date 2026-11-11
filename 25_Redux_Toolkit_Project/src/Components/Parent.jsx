import React,{Component} from "react";

class Parent extends Component{
    constructor(){
        super();
        this.state = { count : 0}
    }
    render(){
        return(<>
        <h1>Count : {this.state.count}</h1>
        <button onClick={()=> this.setState({count: this.state.count + 1})}>Click Me</button>
        </>)
    }
}
export default Parent