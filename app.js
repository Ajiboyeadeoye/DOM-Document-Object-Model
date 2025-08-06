// DOM Manipulation


// getElementById()
const title1 = document.getElementById('main-heading');

// title.style.color = 'red';
title1.style.fontSize = '2rem';



// getElementByClassName()
// const listItem = document.getElementsByClassName("list-items");
// console.log(listItem);

// getElementByTagName()
// const listItem = document.getElementsByTagName("li");
// console.log(listItem);

// queryselector()
// const container = document.querySelector('div');
// console.log(container);
// querySelectorAll()

// const listItems = document.querySelectorAll(".list-items");

// for (i = 0; i < listItems.length; i++) {
//     listItems[i].style.fontSize = "5rem";
// }

// creating element
// const ul = document.querySelector('ul');
// const li = document.createElement('li');

// ul.append(li);
// li.innerText = 'X-Men'

// // modifying the attribute of the element
// li.classList.add('list-items')

// const check = li.classList.contains('list-items');
// console.log(check);

let ul = document.querySelector('ul');
// console.log(ul.parentNode);
// console.log(ul.parentElement);



// const html = document.documentElement;
// console.log(html)

// console.log(ul.childNodes);
// console.log(ul.firstChild)
// console.log(ul.lastChild);


// ul.childNodes[1].style.backgroundColor = 'blue';

// console.log(ul.childNodes);

// console.log(ul.children);

// element.addEventListener("cliick", function);

const buttonTwo = document.querySelector('.btn-2');

function alertBtn () {
    alert('I also love JavaScript')
};

buttonTwo.addEventListener('click', alertBtn);

// mousehover
const newBackgrounfColor = document.querySelector('.box-3');

function changeBgColor() {
    newBackgrounfColor.style.backgroundColor = 'blue';
}

newBackgrounfColor.addEventListener('mouseover', changeBgColor);

// Reveal Event

const revealBtn = document.querySelector('.reveal-btn');

const hiddenContent = document.querySelector('.hidden-content');

function revealContent() {
    if(hiddenContent.classList.contains('reveal-btn')) {
        hiddenContent.classList.remove('reveal-btn')
    } else {
        hiddenContent.classList.add('reveal-btn')
    }
}

revealBtn.addEventListener('click', revealContent)

const submitBtn = document.querySelector('.btn-submit');

function readyToSubmit() {
    alert('You are about to submit, once this button is clicked')
};

submitBtn.addEventListener('click', readyToSubmit);