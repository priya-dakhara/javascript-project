// console.dir(document.body.childNodes(1));
// document.body.childNodes[1].innerText = "hello html";


// document.getElementById("para1");//h1 value return;
// console.log(para1);

// let hedings = document.getElementsByClassName("heding");
// console.log(hedings);
// console.dir(hedings);


// let para = document.getElementsByTagName("p");
// console.log(para);
// console.dir(para);

// let ele = document.querySelector("p"); //1st element
// console.dir(ele);

// let allele = document.querySelectorAll("p");//all element // returns node list like body,head exc....
// console.dir(allele);

// document.body.childNodes[1].innerText = "from apna collge student";

// let h2 = document.querySelector("h1");
// console.dir(h2.innerText);

// h2.innerText = h2.innerText + " from apana collge students";


let divs = document.querySelectorAll(".box");
console.dir(divs);

let index = 1;
for (div of divs){
    console.log(div.innerText);
    div.innerText = `new unique value ${index}`;
    index++;
}

// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 2";

