import React, {Component} from 'react';

class Counter extends Component{
  constructor(props){
    super(props);
    console.log(this.props);
    
        this.state={
         name:"sneha",
         age:10}}

    increseAge=()=>{
     this.setState({
        age:this.state.age+1
     })
    }
    decreseAge=()=>{
        this.setState({
            age:this.state.age-1
        })
    }
  render(){
    return(
      <>
    <h1> hello,{this.props.username}</h1>//props

    //state
    <div>
        <h1>name:{this.state.name}</h1>
        <h1>age:{this.state.age}</h1>
        <button onClick={this.increseAge}></button>
        <button onClick={this.decreseAge}></button>
    </div>
    </>
    )
  }
}

export default Counter;