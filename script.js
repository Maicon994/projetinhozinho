  function addTexto(){
            console.log("Hello World");
            window.document.getElementById("paragrafo").innerHTML = "<h2>Olá! Seja bem vindo(a)!Esse site é muito legal(scrr)</h2>";
            window.document.getElementById("paragrafo").style.color = "rgb(1, 185, 99)";
        }
        function addTextVermelho(){
           window.document.getElementById("paragrafo").innerHTML = "<h2>Clicou duas vezes aqui, Xiru!!!</h2>";
              alert("Você clicou duas vezes!");
           window.document.getElementById("paragrafo").style.color = "rgb(0, 255, 170)";
           window.document.getElementById("button").style.background = "blue";
        }
    