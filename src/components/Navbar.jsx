import { NavLink } from 'react-router-dom';

const Navbar=()=> {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <NavLink className="navbar-brand" to="/programme">
          OFPPT
        </NavLink>

        <div className="navbar-nav">

          <NavLink className="nav-link" to="/programme">
            Programme CAN
          </NavLink>

          <NavLink className="nav-link" to="/demandes">
            Liste Demandes
          </NavLink>

          <NavLink className="nav-link" to="/ajouter">
            Ajouter Demande
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;