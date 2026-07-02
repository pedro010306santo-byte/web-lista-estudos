const form=document.querySelector("#form"),campo=document.querySelector("#materia"),lista=document.querySelector("#lista");
let itens=JSON.parse(localStorage.getItem("estudos")||"[]");
function renderizar(){lista.innerHTML="";itens.forEach((texto,indice)=>{const li=document.createElement("li");
li.append(document.createTextNode(texto));const botao=document.createElement("button");botao.textContent="Concluir";
botao.onclick=()=>{itens.splice(indice,1);salvar()};li.append(botao);lista.append(li)})}
function salvar(){localStorage.setItem("estudos",JSON.stringify(itens));renderizar()}
form.addEventListener("submit",e=>{e.preventDefault();itens.push(campo.value.trim());campo.value="";salvar()});renderizar();
