let btn = document.querySelector("button");

let todo = document.getElementById("todo");

let defaultName = "New Task...";

btn.addEventListener("click", () => {
  let superCard = document.createElement("div")
  superCard.className= "super-card"
  let card = document.createElement("div");
  card.className= "card"
  card.innerText = defaultName;
  card.contentEditable = true;
  superCard.append(card)
  todo.append(superCard);

  card.addEventListener("click", (e) => {
    
    if (card.innerText == defaultName) {
      card.innerText = "";
    }
  });
  card.addEventListener("click", (e) => {
   
    let id = card.getAttribute("set_id")
    if (card.innerText != defaultName && id ) {
      clearTimeout(id)
    }
  });

  card.addEventListener("blur", (e) => {
    
    if (card.innerText.trim() == "") {
      let id = setTimeout(() => {
        superCard.remove();
      }, 3000);
     card.setAttribute("set_id",id)
      
    }
  });

let select = document.createElement("select")
let arr = ["todo","progress","done"]
for(let t of arr){
    let opt = document.createElement("option")
    opt.innerText = t[0].toUpperCase() + t.slice(1).toLowerCase()
    opt.value = t
    select.append(opt)
}
superCard.append(select)

select.addEventListener("change",(e)=>{
   let value = e.target.value
   let section = document.getElementById(value)
   section.append(superCard)
})




});
