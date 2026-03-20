// const regex = /creator/i;
// console.log(regex.test(`Creator id academy`))

// const str = "great! JavaScript "

// const result = str.replace(/JavaScript/, `html`);
// console.log(result)

// const str = `apple, banana, cherry`
// const result = str.split(/,\s*/);
// console.log(result)

// let str = `Студент відвідував заняття 20.10.2022 і більше не появлявся до 24.02.2023`;
// let regexp = /\d\d.\d\d.\d\d\d\d/g
// console.log(str.match(regexp))


// let str = `Hello world! Welcome to java script!`
// let result = str.replace(/\s/g,"-")
// console.log(result)

$(`#email`).val('') 
$(`#password`).val('') 

// для паролю \/
const regexp1_1 = /[a-z]/
const regexp2_1 = /[A-Z]/
const regexp3_1 = /\d/
const regexp4_1 = /[!@#]/
// для пошти \/

const regexp1_2 = /@/g
const regexp2_2 = /\./g

isPassword = false
isEmail = false

$(`#password`).on(`input`, function(){
    question1 = false;
    question2 = false;
    question3 = false;
    question4 = false;
    question5 = false;
    if ($(`#password`).val()) {
        $(`.tips`).removeClass(`hideTips`)
        $(`.tips`).addClass(`showTips`)
        
    }

    if ($(`#password`).val().length >= 6 && $(`#password`).val().length <= 20)  {
            $(`#tips2`).css(`color`, `green`)
            question1 = true;
        } else {
            $(`#tips2`).css(`color`, `red`)
            question1 = false;
        }

        if (regexp1_1.test(`${$(`#password`).val()}`)) {
            $(`#tips1`).css(`color`, `green`)
            question2 = true;
        } else {
            $(`#tips1`).css(`color`, `red`)
            question2 = false;
        }

        if (regexp2_1.test(`${$(`#password`).val()}`)) {
            $(`#tips3`).css(`color`, `green`)
            question3 = true;
        } else {
            $(`#tips3`).css(`color`, `red`)
            question3 = false;
        }

        if (regexp3_1.test(`${$(`#password`).val()}`)) {
            $(`#tips4`).css(`color`, `green`)
            question4 = true;
        } else {
            $(`#tips4`).css(`color`, `red`)
            question4 = false;
        }

        if (regexp4_1.test(`${$(`#password`).val()}`)) {
            $(`#tips5`).css(`color`, `green`)
            question5 = true;
        } else {
            $(`#tips5`).css(`color`, `red`)
            question5 = false;
        }

        if (question1 == true && question2 == true && question3 == true && question4 == true && question5 == true) {
            isPassword = true
        } else {
            isPassword = false
        }
    
})

$(`#agree`).click(function() {
    email = $(`#email`).val()
    sliseEmail = email.split(regexp1_2);
    
    
    try {
            if (email.match(regexp1_2).length == 1) {

        console.log(`find '@'`)
        console.log(email.match(regexp1_2))

        if (sliseEmail.length = 3) {

            console.log(`find 3 elements`)

            if (sliseEmail[1].match(regexp2_2).length == 1) {

                

                const domainLength = email.length - email.lastIndexOf(".") - 1

                if (domainLength >= 2 && domainLength <= 3) {
                console.log("find normal domen")
                isEmail = true
                logInSys()
                $(`.error`).addClass(`hideError`)
                $(`.error`).removeClass(`showError`)

            } else {
                console.log(domainLength)
                console.log(`error 4`)
                $(`.error`).removeClass(`hideError`)
                $(`.error`).addClass(`showError`)
                isEmail = false
            }

            } else {
            console.log(`error 3`)
            $(`.error`).removeClass(`hideError`)
        $(`.error`).addClass(`showError`)
        isEmail = false
            }

            

        } else {
        console.log(`error 2`)
        $(`.error`).removeClass(`hideError`)
        $(`.error`).addClass(`showError`)
        isEmail = false
    }
    } else {
        console.log(`error 1`)
        $(`.error`).removeClass(`hideError`)
        $(`.error`).addClass(`showError`)
        isEmail = false
    }
    } catch (error) {
        $(`.error`).removeClass(`hideError`)
        $(`.error`).addClass(`showError`)
        isEmail = false
    }


})



function logInSys() {
    if (isEmail == true && isPassword == true) {
        $(`.logInBox`).css(`display`, `none`)
        $(`#WELCOME`).css(`display`, `flex`)
    }
}


