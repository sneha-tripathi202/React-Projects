import React,{Component} from "react";

class Props extends Component{
   constructor(props){
    super(props)
    console.log(this);

    this.state={
        
    }
    
   }

    render(){
        return(
            <>
            <h1>hello,my name is {this.props.name}</h1>
            </>
        )
    }
}

export default Props;
