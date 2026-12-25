// const userAge = 1

// userAge >= 3 ? alert('yay') : alert('nay')

// big picture

const userName = document.getElementById("userName")
const lastName = document.getElementById("lastName")
const gender = document.getElementById("gender")
const submit = document.getElementById("submit")
const section = document.querySelector("section")

const maleImg = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEJYLSHL0dOnuybbY-1Meo-XgWpJAdQqSMf7i_TQxY-QZxUWlcHSetx6mm&s=10'

const femaleImg = 'https://i.scdn.co/image/ab67616d0000b27356021e26fd463e7c1d062a9d'

const noGenderImg = 'https://i.scdn.co/image/ab67616d0000b27368a98fbab0b01a7f59f7f6f3'

function getIcon(gender) {

    if(gender.toLowerCase() === 'male') {
        return maleImg

    } else if(gender.toLowerCase() === 'female') {
        return femaleImg

    } else {
        return noGenderImg
    }
}

submit.addEventListener('click', ()=> {

    const userFirstName = userName.value;
    const userLastName = lastName.value;
    const userGender = gender.value;

    section.innerHTML = `

        <img src="${getIcon(userGender)}" alt="${userFirstName}">

        <div>
            <h2>name: ${userFirstName}</h2>
            <h2>last name: ${userLastName}</h2>
        </div>
    `
})

let txt = 'I love you...'
let txt1 = 'So much...'

let fullText = txt.concat(" ", txt1)

console.log(txt.toLowerCase().trim())
console.log(txt.length)
console.log(txt[4])
console.log(txt.concat(txt, txt1))
console.log(txt.replace('love', 'hate'))