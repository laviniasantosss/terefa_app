import './style.css'
import { useState } from "react";

export function TarefaForm(){
   
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [dataPrazo, setDataPrazo] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault()
    
        const tarefa = {
            titulo,
            descricao,
            data_prazo: dataPrazo
        }
        
        console.log(titulo)
        try {
            const response = await fetch("http://localhost:3333/api/tarefas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body:JSON.stringify(tarefa)
            })

            const data = response.json()
            console.log(data)

            if(response.ok){
                alert("Tarefa cadastrada com sucesso")
                setTitulo("")
                setDescricao("")
                setDataPrazo("")
            } else {
                alert(`Error: ${data.message}`)
            }
        } catch (error) {
            alert("Error ao enviar dados", error)
        }
    }
    return(
        <form className="form-tarefa" onSubmit={handleSubmit}>
            <h3>Cadastro de Atividades</h3>
            <label htmlFor="titulo">Titulo da tarefa</label>
            <input
            type="text"
            id="titulo"
            name="titulo"
            onChange={(e) => setTitulo(e.target.value)}
            //(e) é o evento do formulario, valor da variavel
            placeholder="Estudar react"
            />
            <label htmlFor="descricao">Descreva sua Tarefa</label>
            <textarea
                name="descricao"
                id="descricao"
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="O que é preciso pra realizar a tarefa"
            />
            <label htmlFor="data_prazo">Defina a data limite</label>
            <input
            type="date"
            name="data_prazo"    
            id="data_prazo" 
            onChange={(e) => setDataPrazo(e.target.value)}
             />

             <input type="submit" value="Cadastrar Tarefa" />
            
        </form>
    )

}