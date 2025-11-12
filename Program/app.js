//document object model
console.log(document);
//deep inspection
console.dir(document);

//manipulating the body element
console.dir(document.body);
document.body.innerHTML = "Hello from JS";
document.body.innerHTML = "<h1>Hello from JS</h1>";
//document.body.innerHTML = "<button>Click Me</button>";
document.body.innerHTML = document.body.innerHTML + "<button>Click Me</button>";

//manipulating styles
console.log(document.body.style);
document.body.style.backgroundColor = "lightblue";
document.body.style.textAlign = "center";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.color = "darkblue";