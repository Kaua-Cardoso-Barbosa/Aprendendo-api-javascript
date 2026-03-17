import {useState} from "react";

export default function App(){

  const [mensagem, setMensagem] = useState("")
  async function  buscarCachorro(){
    var retorno = await fetch("https://apps-api-livros.ucxocw.easypanel.host/",{
      method: "GET",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      }
    })

    retorno = await retorno.json()
    setMensagem(retorno.mensagem)
    console.log(mensagem)
  }

  return (
      <>
        <p>{mensagem}</p>
        <h1>Trabalhando com APIS</h1>
        <button onClick={buscarCachorro}>Buscar Cachoroo</button>
      </>
  )
}