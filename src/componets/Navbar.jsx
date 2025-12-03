
import {Link} from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../css/Navbar.css';



export default function Nav_bar() {
 const [show, setShow] = useState(false);
  
 const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  
  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="md" className='navbar fixed-top'>
      <Container>
        <Navbar.Brand as={Link} to="/home"><img className='logo rounded-3 pe-2' src="/assets/logo.png" alt="Zen" />Alizen Juma</Navbar.Brand>

        <Navbar.Toggle onClick={handleShow}
        className='cancel' />

        <Navbar.Offcanvas
          show={show}
          onHide={handleClose}
          placement="end"
          className='offbody'
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Wendy</Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav className="justify-content-end flex-grow-1 pe-3">
              <Nav.Link as={Link} to="/home" onClick={handleClose}>
              <i class="bi bi-house-door"></i> Home</Nav.Link>
              <Nav.Link as={Link} to="/about" onClick={handleClose}>
              <i class="bi bi-info-circle"></i> About</Nav.Link>
              <Nav.Link as={Link} to="/skills" onClick={handleClose}><i class="bi bi-incognito"></i> Skills</Nav.Link>
              <Nav.Link as={Link} to="/projects" onClick={handleClose}><i class="bi bi-database-gear"></i> Projects</Nav.Link>
            
            </Nav>

           
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );

}




