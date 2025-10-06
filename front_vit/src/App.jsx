
import './App.css'
import { TarefaForm } from './components/tarefaForm'
import { Header } from './components/ui/Header'

function App() {

  return (

    <div className='container'>
      <Header/>
      <main>
        <TarefaForm/>
        <div>Lista de tarefas</div>
      </main>
    </div>
   

  )
}

export default App
