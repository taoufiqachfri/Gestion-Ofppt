
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProgrammeCan from "./components/ProgrameCan"
import ListeDemandes from "./components/ListeDemande"
import AjouterDemande from "./components/AjouterDemande";

const App=()=> {

  return (
    <>
      <Navbar />
      <div className="container mt-4">

        <Routes>
          <Route
            path="/"
            element={<Navigate to="/programme" />}/>

          <Route
            path="/programme"
            element={<ProgrammeCan />}
          />

          <Route
            path="/demandes"
            element={<ListeDemandes />}
          />

          <Route
            path="/ajouter"
            element={<AjouterDemande />}
          />

        </Routes>

      </div>
    </>
  );
}

export default App;
