let input = "";
let justCalculated = false;

function clickButton(button){
    let val = button.innerText;
    let operators ="+-*/";

    if(val === "AC"){
        input = "";
        document.querySelector(".answer").innerText = "0";
        justCalculated = false;
    } else if (val === "="){
        try{
            let result = eval(input)
            document.querySelector(".answer").innerText = result;
            input = result.toString();
            justCalculated = true;
        }catch{
            document.querySelector(".answer").innerText = "error";
            input = "";
            justCalculated = false;
        }
    } else{
        if(justCalculated && "012345678900".includes(val)){
            input = val;
            justCalculated = false;
        } else if(input === "0" && "012345678900".includes(val)){
            input= val;
        } else if(operators.includes(val) && operators.includes(input.slice(-1))){
            input = input.slice(0 , -1) + val;
        } else if(val === "."){
            let lastNumber = input.split(/[\+\-\*\/]/).pop();
            if(lastNumber.includes(".")){
                return;
            }else{
                input += val;
            }
        }
        else{
            input += val;
            justCalculated = false;
        }
        document.querySelector(".answer").innerText = input;
        
    }
}