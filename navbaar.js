import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ margin: '0px', padding: '20px', display: 'flex', gap: '20px' , backgroundColor: '#8696f0'}}>
      <Link to="/" style={{ fontWeight: 'bold' }}>Dashboard</Link> | 
      <Link to="/events" style={{ fontWeight: 'bold' }}>Events</Link> | 
      <Link to="/participants" style={{ fontWeight: 'bold' }}>Participants</Link>
    </nav>
  );
}

export default Navbar;