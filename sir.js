
let todoBtn = document.querySelector("button")

let todoSection = document.querySelector("#todo")

let defaultCardValue = "New Task..."

let count = 0
todoBtn.addEventListener("click", ()=>{
    let card = document.createElement("div")
    card.className="card"
    card.id = "card"+(++count)
    card.innerText = defaultCardValue
    card.contentEditable = true
    card.draggable=true
    todoSection.append(card)
    

    card.addEventListener("click", (e)=>{
         let currentCard = e.target 
         if(currentCard.innerText == defaultCardValue){
            currentCard.innerText = ""
         }
    })

    card.addEventListener("click", (e)=>{
         let currentCard = e.target 
         let id = currentCard.getAttribute("set_id")
         if(id){
          console.log("deletetion is cancelled")
            clearTimeout(id)
         }
    })
    card.addEventListener("blur",(e)=>{
          let currentCard = e.target 
          // console.log("hello", currentCard, "value",currentCard.innerText)
          if(currentCard.innerText.trim() == ""){
            console.log("deletetion is scheduled")
           let id =  cardSetTimeoutId = setTimeout(()=>{
                currentCard.remove()
            } , 7000)
            currentCard.setAttribute("set_id", id)
            console.log(currentCard)
          }

    })


    // drag and drop event Type 1: 
     
    // dragstart , dragend

    card.addEventListener("dragstart", (e)=>{
        console.log("drag has started")
        e.dataTransfer.setData("text", card.id)
        card.style.opacity = 0.5
    })

    card.addEventListener("dragend", ()=>{
        console.log("drag has ended")
         card.style.opacity = 1
    })

    // drag and drop event Type 2:  // they are applied on floor

    let dragEvents = ["dragover", "dragenter", "drop"] 





    let columns = document.querySelectorAll(".column")

    // todo = columns[0]

    for(let de of dragEvents){

        for(let col of columns){
            col.addEventListener(de, (e)=>{
                e.preventDefault()
                
                console.log("current event fired is", de)
               

                if(de == "drop"){
                  let idOfCardDropped = e.dataTransfer.getData("text")
                //   console.log(idOfCardDropped)
                  let cardDropped = document.getElementById(idOfCardDropped)
                  col.append(cardDropped)
                }
                
            })
        }

    }


    

    

    
})