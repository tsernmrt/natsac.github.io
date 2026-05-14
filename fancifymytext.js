function biggerMake(){
     let areaT =document.getElementById("areaT");
     areaT.style.fontSize="24pt";


}
function tomoo(){

    let areaT= document.getElementById("areaT");
    let text = areaT.value.toUpperCase();
    let line =text.split(".");
    for(let j=0;j<line.length-1;j++){
        line[j]=line[j].trim()+"-MOO";
    }
    areaT.value= line.join(". ");
}

function modifyFan(){
     let areaT =document.getElementById("areaT");
     let fan =document.getElementById("fan");
     if(fan.checked){
        areaT.style.fontWeight="bold";
        areaT.style.color="blue";
        areaT.style.textDecoration="underline";
     }else{
        areaT.style.fontWeight="normal";
        areaT.style.color="black";
        areaT.style.textDecoration="none";
     }


}


