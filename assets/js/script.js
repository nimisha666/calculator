let bgImg = {
   Img1: "https://i.pinimg.com/736x/f9/12/46/f91246d040948a819739ea9e4a5cde36.jpg",
    Img2: "https://i.pinimg.com/1200x/ea/22/6e/ea226e2bdc0bdbe4d398a2aaa46e73e3.jpg",
    Img3: "https://i.pinimg.com/736x/fb/28/13/fb28135b10c7bdad67a138705aab9d89.jpg",
    Img4: "https://i.pinimg.com/1200x/62/a1/1f/62a11fe123431f6da76b1e5e6ce2a677.jpg",
    Img5: "https://i.pinimg.com/736x/e1/43/b7/e143b731582a6431b6a12097aa604df9.jpg",
    Img6: "https://i.pinimg.com/1200x/5f/53/89/5f53892e6b1daa020002a18559d162cc.jpg",
    Img7: "https://i.pinimg.com/736x/32/0b/ee/320bee64c865a6328122a5d9646555bd.jpg",
    Img8: "https://i.pinimg.com/736x/52/0c/50/520c502565c62ba50c9d55b9398c8877.jpg",
    Img9: "https://i.pinimg.com/1200x/a3/35/eb/a335ebcc52c2f051c8ac11f6063cdb8a.jpg",
    Img10: "https://i.pinimg.com/1200x/d5/ca/b9/d5cab9e9d8a5435eb21e12552ad6bb82.jpg",
    Img11: "https://i.pinimg.com/1200x/c8/8d/81/c88d81d8fc4d6989fb5841edb6d185bf.jpg",
    Img12: "https://i.pinimg.com/736x/f9/12/46/f91246d040948a819739ea9e4a5cde36.jpg",
    Img13: "https://i.pinimg.com/1200x/4f/d3/bf/4fd3bf6a0ef9c73234732d1da2d68ca4.jpg",
    Img14: "https://i.pinimg.com/736x/89/a9/f1/89a9f1896fc565b878a55c5f708afb73.jpg",
    Img15: "https://i.pinimg.com/736x/38/37/60/383760d826f6ff18929ad0ba0892e783.jpg",
    Img16: "https://i.pinimg.com/736x/af/ab/f2/afabf2b1a33b7a5f0e87fd5b28f06963.jpg",
    Img17: "https://i.pinimg.com/736x/c9/e7/d9/c9e7d91a897fd49044312345ce17ba21.jpg",
    Img18: "https://i.pinimg.com/736x/39/9a/8b/399a8bc64e18ed28ef601f27099050e2.jpg",
    Img19: "https://i.pinimg.com/736x/b0/87/94/b0879436baa0b745191abcbb148ee492.jpg",
    Img20: "https://i.pinimg.com/1200x/c9/c4/be/c9c4be2fc8dc684a4f8f3296a61d3fbb.jpg",
}

const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let expression = "";

let images = Object.values(bgImg);

buttons.forEach((button, index) => {
    if (images[index]) {
        button.style.backgroundImage = `url(${images[index]})`;
        button.style.backgroundSize = "cover";
        button.style.backgroundPosition = "center";
    }

    button.style.color = "black";
    button.style.fontWeight = "bold";
    button.style.fontSize = "18px";
    button.style.textShadow = "1px 1px 3px rgba(0,0,0,0.8)";
    button.style.border = "1px solid #ccc";
});

function calculate(value){
    if(value === "AC"){
        expression = "";
        display.value = "";
    }else if (value === "DEL"){
        expression = expression.slice(0, -1);
        display.value = expression;
    }else if(value === "="){
        try{
            expression = expression.replace(/%/g, "/100");
            expression = eval(expression).toString();
            display.value = expression;
        }catch{
            display.value = "Error";
            expression = "";
        }
    }else{
        expression += value;
        display.value = expression;
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", (e) => calculate(e.target.dataset.value));
});