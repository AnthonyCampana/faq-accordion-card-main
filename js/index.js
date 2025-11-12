const buttons = document.querySelectorAll(".FAQ-question")

buttons.forEach(function(button) {
    button.addEventListener("click", (event) => {
        answers = document.querySelectorAll(".FAQ-answer")

        answers.forEach(element => {
            defaultWeight = element.previousElementSibling.firstElementChild

            if (defaultWeight.style.fontWeight == 700) {
                element.style.display = "none"
                defaultWeight.style.fontWeight = 400
                defaultWeight.nextElementSibling.style.transform = "rotate(0deg)"
                console.log(defaultWeight.nextElementSibling)
            }
        });
        
        if (event.target.localName === 'p') {
            event.target.style.fontWeight = 700
            rotateImage = event.target.nextElementSibling
            rotateImage.style.transform = "rotate(180deg)"
        }
        else if(event.target.localName === 'button') {
            event.target.firstElementChild.style.fontWeight = 700
            rotateImage = event.target.lastElementChild
            rotateImage.style.transform = "rotate(180deg)"
        }
        else{
            event.target.style.transform = "rotate(180deg)"
            changeWeight = event.target.previousElementSibling
            changeWeight.style.fontWeight = 700
        }

        displayAnswer = event.target.parentNode.nextElementSibling
        displayAnswer.style.display = "block"
    })
})