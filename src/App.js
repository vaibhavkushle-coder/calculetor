import { useState } from "react";

function App(){
  const [input,setInput]=useState("");

  const buttons=[
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","=","+",
    "🔙","C"
  ]

function calculate(input){
  let tokens=input.match(/(\d+\.?\d*|[+\-*/])/g);
  if(!tokens){
    return "Error";
  }
  for(let i=0; i<tokens.length; i++){
    if(tokens[i]==="*" || tokens[i]==="/"){
      let result;
      if(tokens[i]==="*"){
        result=Number(tokens[i-1])*Number(tokens[i+1]);
      }else{
        if(
          Number(tokens[i+1])===0
        ){return "Error";}
        result=Number(tokens[i-1])/Number(tokens[i+1]);
      }
      tokens.splice(i-1,3,result.toString());
      i--;
    }
  }

  let result=Number(tokens[0]);
  for(let i=1; i<tokens.length; i+=2){
    let operator=tokens[i];
    let num=Number(tokens[i+1]);
    if(operator==="+"){
      result+=num;
    }else{
      result-=num;
    }
  }
  return result;
}

  function handleClick(value){
    if(value==="="){
      let operators=["/","*","+","-"];
      let lastChar=input[input.length-1];
      if(
        operators.includes(lastChar)
      ){return;}
      try{
        let result=calculate(input);
        setInput(result.toString());
      }catch{
        setInput("Error");
      }
    }
    else if(value==="🔙"){
      setInput(prev=>prev.slice(0,-1));
    }
    else if(value==="C"){
      setInput("");
    }
    else{
      let operators=["+","/","*","-"];
      if(
        input===""
        &&
        operators.includes(value)
      ){return;}
      let lastChar=input[input.length-1];
      if(
        operators.includes(lastChar)
        &&
        operators.includes(value)
      ){return;}
      if(value==="."){
        let parts=input.split(/[+\-*/]/);
        let correntNumber=parts[parts.length-1];
        if(
          correntNumber.includes(value)
        ){return;}
      }
      setInput(prev=>prev+value);
    }
  }

  return(

    <div style={{
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      background:"#f2f2f2"
    }}>
      <div style={{
        padding:"25px",
        borderRadius:"10px",
        background:"white",
        boxShadow:"0 0 10px rgba(0,0,0,0.2)"
      }}>
      <h1>Calculator</h1>

      <input
      type="text"
      value={input}
      readOnly
      style={{
        width:"100%",
        padding:"15px",
        fontSize:"26px",
        marginBottom:"15px",
        fontWeight:"bold",
        textAlign:"right",
        borderRadius:"5px",
        border:"1px solid #ccc"
      }}
      />

  

      <br/><br/>
<div
style={{
  display:"grid",
  gridTemplateColumns:"repeat(4,1fr)",
  gap:"10px"
}}>
  {buttons.map((item,index)=>(
    <button 
    key={index}
    onClick={()=>handleClick(item)}

    onMouseEnter={(e)=>
      e.target.style.transform="scale(1.09)"
    }
    onMouseLeave={(e)=>
      e.target.style.transform="scale(1)"
    }
    style={{
      transition:"0.2s",
      padding:"15px",
      fontSize:"18px",
      borderRadius:"8px",
      border:"none",
      fontWeight:"bold",
      cursor:"pointer",
      background:
      item==="="?"#4CAF50":
      item==="C"?"#f44336":
      ["+","-","*","/"].includes(item)?"#2196F3":"#ddd",
    }}
    >{item}</button>
  ))}
</div>

    </div>
    </div>
  );
}
export default App;