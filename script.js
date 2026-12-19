let btn = document.querySelectorAll(".btns")
let equal = document.getElementById("equal")
let remove = document.getElementById("remove")
let screen = document.getElementById("screen")
let clear = document.getElementById("clear")
let firstnumber = ""
let operator = ""
let secondnumber = ""
let flag = false
btn.forEach(function (button) {
    button.addEventListener("click", function () {
        if (button.textContent === "+") {
            screen.textContent += button.textContent
            operator = "+"
        }
        else if (button.textContent === "-") {
            screen.textContent += button.textContent
            operator = "-"
        }
        else if (button.textContent === "*") {
            screen.textContent += button.textContent
            operator = "*"
        }
        else if (button.textContent === "/") {
            screen.textContent += button.textContent
            operator = "/"
        }
        else {
            if (flag) {
                screen.textContent = ""
                firstnumber = ""
                secondnumber = ""
                operator = ""
                flag = false
            }
            screen.textContent += button.textContent

            if (operator === "") {
                firstnumber += button.textContent
            }
            else {
                secondnumber += button.textContent
            }      
        }
    })
})
remove.addEventListener("click", function () {
    screen.textContent = screen.textContent.slice(0, -1)
    if (operator === "") {
        firstnumber = firstnumber.slice(0, -1)
    }
    else {
        secondnumber = secondnumber.slice(0, -1)
    }
})
equal.addEventListener("click", function () {

    if (operator === "+") {
        screen.textContent = Number(firstnumber) + Number(secondnumber)
        firstnumber = ""
        secondnumber = ""
        operator = ""
        flag = true
    }
    else if (operator === "-") {
        screen.textContent = Number(firstnumber) - Number(secondnumber)
        firstnumber = ""
        secondnumber = ""
        operator = ""
        flag = truej
    }
    else if (operator === "*") {
        screen.textContent = Number(firstnumber) * Number(secondnumber)
        firstnumber = ""
        secondnumber = ""
        operator = ""
        flag = true
    }
    else if (operator === "/") {
        if (secondnumber === "0") {
            screen.textContent = "ERROR"
            flag = true
        }
        else {
            screen.textContent = Number(firstnumber) / Number(secondnumber)
        }
        firstnumber = ""
        secondnumber = ""
        operator = ""
        flag = true
    }
})
clear.addEventListener("click", function () {
    screen.textContent = ""
    firstnumber = ""
    secondnumber = ""
    operator = ""
    flag = false
})