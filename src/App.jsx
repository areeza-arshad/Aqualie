import Aqualie from "./components/Aqualie"
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";

function App() {

  return (
    <>
      <Aqualie/>
      {/* <Routes>
        <Route path="/" element={<Navbar/>}>
          <Route index element={<Aqualie/>}/>
        </Route>
      </Routes> */}
      
    </>
  )
}

export default App;
