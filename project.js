let but=document.querySelectorAll(".button");
let res=document.getElementById("input");
let string="";
let dolor=100;
Array.from(but).forEach((button)=>{
  button.addEventListener('click',(e)=>{
    if(e.target.innerText=='='){
      string=eval(string);
      res.value=string;
    }else if(e.target.innerText=='C'){
      string="";
      res.value=string;
    }else if(e.target.innerText=='$'){
      string=eval(string*dolor);
      res.value=string;
    }else{
      string=string+e.target.innerText;  
      res.value=string;
    }
  })
})
let str="abhi";