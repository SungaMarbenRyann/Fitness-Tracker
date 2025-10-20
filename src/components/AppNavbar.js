import { useContext } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import UserContext from '../UserContext';

export default function AppNavbar() {
    const { user, unsetUser, notyf } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        unsetUser();
        notyf?.success('Logged out');
        navigate('/login', { replace: true });
    };

    return (
        <Navbar
            expand="lg"
            className="py-2"
            style={{
                backgroundColor: '#ff7f00', // orange
                color: '#fff',
                width: '100%',
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                position: 'relative',
                zIndex: 10
            }}
        >
            {/* Full-width orange background */}
            <Container fluid className="px-5">
                {/* Brand centered in large screens */}
                <Navbar.Brand
                    as={Link}
                    to={user?.id ? "/workouts" : "/login"}
                    className="fw-bold mx-auto"
                    style={{
                        color: '#fff',
                        fontSize: '1.6rem',
                        letterSpacing: '1px',
                        flexGrow: 1
                    }}
                >
                    Fitness Tracker
                </Navbar.Brand>

                <Navbar.Toggle
                    aria-controls="main-navbar"
                    className="border-0"
                    style={{ backgroundColor: '#fff' }}
                />

                <Navbar.Collapse
                    id="main-navbar"
                    className="justify-content-end"
                >
                    <Nav className="align-items-center">
                        {user && user.id ? (
                            <>
                                <Nav.Link
                                    as={Link}
                                    to={"/workouts"}
                                    style={{
                                        color: '#fff',
                                        fontWeight: '500',
                                        fontSize: '1rem',
                                        marginRight: '10px'
                                    }}
                                >
                                    My Workouts
                                </Nav.Link>
                                <Button
                                    size="sm"
                                    style={{
                                        backgroundColor: '#555',
                                        color: '#fff',
                                        border: 'none',
                                        fontWeight: '500',
                                        borderRadius: '20px',
                                        padding: '5px 15px'
                                    }}
                                    onClick={handleLogout}
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link
                                    as={Link}
                                    to="/login"
                                    style={{
                                        color: '#fff',
                                        fontWeight: '500',
                                        fontSize: '1rem',
                                        marginRight: '10px'
                                    }}
                                >
                                    Login
                                </Nav.Link>
                                <Nav.Link
                                    as={Link}
                                    to="/register"
                                    style={{
                                        color: '#fff',
                                        fontWeight: '500',
                                        fontSize: '1rem'
                                    }}
                                >
                                    Register
                                </Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
