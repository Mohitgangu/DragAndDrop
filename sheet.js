let container = document.querySelector(".container");

let rows = 100;
let columns = 26;

for (let i = 0; i <= columns; i++) {
  let cell = document.createElement("div");
  if (i == 0) {
    cell.innerText = "->";
  } else {
    cell.innerText = String.fromCharCode(64 + i);
  }
  cell.classList.add("cell-header");
  cell.classList.add("cell");
  container.append(cell);
}

count = 0;
for(let i = 1; i <= rows; i++) {
  for(let j = 0; j <= columns; j++) {
    let cell = document.createElement("div");

    if(j == 0) {
      cell.innerText = ++count;
      cell.classList.add("cell-header");
    } 
    else{
      //  cell.innerText = i + " " + j
      cell.setAttribute("data-row", i);
      cell.setAttribute("data-column", j);
      cell.setAttribute("contentEditable", true);
     cell.addEventListener("click", selectionLogic);
    //   console.log(j)
    }

    // cell.innerText= `${i} and ${j}`
    cell.classList.add("cell");
    container.append(cell);
  }
}

let set = new Set()

function selectionLogic(e){
    let currentCell = e.target
    if(set.size==0){
        set.add(currentCell)
        currentCell.classList.add("selected")
    }
    else if(e.ctrlKey==true){
      if(set.has(currentCell)){
      set.delete(currentCell)
        currentCell.classList.remove("selected")
      }
      else{
        set.add(currentCell)
        currentCell.classList.add("selected")
      }
        
    }
    else if(e.ctrlKey==false){
       
    for(let t of set){
        t.classList.remove("selected")
    }
      set.clear()
      set.add(currentCell)
      currentCell.classList.add("selected")
   }


   console.log(set)
   

    
}


let boldBtn = document.getElementById("bold")
boldBtn.addEventListener("click",()=>{
  for(let t of set){
     t.style.fontWeight =  t.style.fontWeight == "bold" ? "normal": "bold"
  }
})

let italicBtn = document.getElementById("italic")
italicBtn.addEventListener("click",()=>{
  for(let t of set){
     t.style.fontStyle =  t.style.fontStyle == "italic" ? "normal": "italic"
  }
})

let underLineBtn = document.getElementById("underline")
underLineBtn.addEventListener("click",()=>{
  for(let t of set){
     t.style.textDecoration =  t.style.textDecoration == "underline" ? "none": "underline"
  }
})

let colorPicker = document.getElementById("color")
colorPicker.addEventListener("input",()=>{
  for(let t of set){
     t.style.color =  colorPicker.value
  }
})

let leftBtn = document.getElementById("left")
leftBtn.addEventListener("click",()=>{
  for(let t of set){
     t.style.textAlign =  "left"
  }
})

let rightBtn = document.getElementById("right")
rightBtn.addEventListener("click",()=>{
  for(let t of set){
     t.style.textAlign =  "right"
  }
})

let centerBtn = document.getElementById("center")
centerBtn.addEventListener("click",()=>{
  for(let t of set){
     t.style.textAlign =  "center"
  }
})
