import { BrowserRouter,Route,Routes } from "react-router-dom";
import ToDoApp from "./ToDoApp.jsx";
import Error from "./Error.jsx";
import ToDoTable from "./ToDoTable.jsx";

function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<ToDoApp />} />
       <Route path="/view" element={< ToDoTable/>}/>
     </Routes>
    </BrowserRouter>
 </>
  );
}

export default App;