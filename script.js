// =========================
// GH SOLUÇÃO
// Script Principal
// =========================

// Rolagem suave
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e){

        e.preventDefault();

        const alvo = document.querySelector(this.getAttribute("href"));

        if(alvo){

            alvo.scrollIntoView({
                behavior:"smooth"
            });

        }

    });
});

// Botão voltar ao topo

const topo = document.createElement("button");

topo.innerHTML="↑";

topo.id="btnTopo";

document.body.appendChild(topo);

topo.style.position="fixed";
topo.style.bottom="25px";
topo.style.right="25px";
topo.style.width="55px";
topo.style.height="55px";
topo.style.borderRadius="50%";
topo.style.background="#D4AF37";
topo.style.color="#000";
topo.style.border="none";
topo.style.cursor="pointer";
topo.style.fontSize="24px";
topo.style.display="none";
topo.style.zIndex="9999";
topo.style.boxShadow="0 0 20px rgba(212,175,55,.5)";

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topo.style.display="block";

    }else{

        topo.style.display="none";

    }

});

topo.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// Animação dos cards

const elementos=document.querySelectorAll(".card,.sobre,.galeria");

const observer=new IntersectionObserver((itens)=>{

itens.forEach(item=>{

if(item.isIntersecting){

item.target.style.opacity="1";
item.target.style.transform="translateY(0)";

}

});

},{threshold:0.2});

elementos.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition=".8s";

observer.observe(el);

});

console.log("GH Solução carregado com sucesso.");
