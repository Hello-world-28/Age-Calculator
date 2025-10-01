let userInput = document.getElementById("Date");
userInput.max = new Date().toISOString().split("T")[0];
const calBtn = document.querySelector(".Calculate-Btn");
const resultBox = document.getElementById("result");

calBtn.addEventListener("click", ()=>{
    let BirthDate = new Date(userInput.value);
    if(!userInput.value){
        alert("⚠️ Please select a date first.");
        return;
    }

    let d1 = BirthDate.getDate();
    let m1 = BirthDate.getMonth()+1;
    let y1 = BirthDate.getFullYear();

    let today = new Date();
    let d2 = today.getDate();
    let m2 = today.getMonth()+1;
    let y2 = today.getFullYear();

    let d3, m3, y3;
    y3 = y2-y1;
    if (m2>=m1){
        m3 = m2-m1;
    }else{
        y3--;
        m3 = 12+m2-m1;
    }
    if(d2>=d1){
        d3=d2-d1;
    }else{
        m3--;
        d3 = getDaysInMonth(y2, m2-1) + d2 - d1;
    }
    if(m3<0){
        m3 = 11;
        y3--;
    }
    //String is a constructor, not a type declaration in JS.
    result.hidden = false;
    resultBox.innerHTML = `You are <span>${y3} </span> years, <span>${m3} </span> months and <span>${d3}</span> days old.`;
});

function getDaysInMonth(year, month){
    return new Date(year, month, 0).getDate();
}