// ===============================
// MODO CLARO / ESCURO
// ===============================

const themeBtn = document.getElementById("themeBtn");

// Carrega o tema salvo
if(localStorage.getItem("tema") === "dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeBtn.addEventListener("click", ()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("tema","dark");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }else{
        localStorage.setItem("tema","light");
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});

// ===============================
// FLORES CAINDO
// ===============================

const flowers = document.getElementById("flowers");

function criarFlor(){

    const flor = document.createElement("div");

    flor.innerHTML = "🌸";

    flor.style.position = "fixed";
    flor.style.left = Math.random() * window.innerWidth + "px";
    flor.style.top = "-40px";

    flor.style.fontSize = (18 + Math.random() * 18) + "px";

    flor.style.opacity = Math.random();

    flor.style.pointerEvents = "none";

    flor.style.zIndex = "0";

    flowers.appendChild(flor);

    let y = -40;

    const velocidade = 1 + Math.random() * 2;
    const lado = (Math.random() - 0.5) * 1.2;

    function animar(){

        y += velocidade;

        flor.style.top = y + "px";

        flor.style.left =
            parseFloat(flor.style.left) + lado + "px";

        flor.style.transform =
            `rotate(${y}deg)`;

        if(y > window.innerHeight + 40){

            flor.remove();

        }else{

            requestAnimationFrame(animar);

        }

    }

    animar();

}

setInterval(criarFlor, 400);

// ===============================
// EFEITO NOS BOTÕES
// ===============================

document.querySelectorAll(".btn").forEach(botao=>{

    botao.addEventListener("mousedown",()=>{

        botao.style.transform = "scale(.95)";

    });

    botao.addEventListener("mouseup",()=>{

        botao.style.transform = "";

    });

    botao.addEventListener("mouseleave",()=>{

        botao.style.transform = "";

    });

});

// ===============================
// EFEITO NA FOTO
// ===============================

const foto = document.querySelector(".perfil");

foto.addEventListener("mouseenter",()=>{

    foto.style.transform = "scale(1.05)";

});

foto.addEventListener("mouseleave",()=>{

    foto.style.transform = "";

});