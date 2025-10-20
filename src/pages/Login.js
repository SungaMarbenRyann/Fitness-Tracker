import { useState, useEffect, useContext } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { Notyf } from 'notyf';
import UserContext from '../UserContext';

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/workouts';
    const { setUser, notyf } = useContext(UserContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => setIsActive(email !== '' && password !== ''), [email, password]);

    const authenticate = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            const res = await fetch('https://fitnessapp-api-ln8u.onrender.com/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (!res.ok || !data.access) {
                const msg = data.message === 'Incorrect email or password'
                    ? 'Incorrect Credentials. Try Again.'
                    : (data.message || 'Login failed');
                notyf.error(msg);
                return;
            }

            localStorage.setItem('token', data.access);
            await retrieveUserDetails(data.access);
            notyf.success('Successful Login');
            navigate(from, { replace: true });
        } catch {
            notyf.error('Network error. Please try again.');
        } finally {
            setSubmitting(false);
            setEmail('');
            setPassword('');
        }
    };

    const retrieveUserDetails = async (token) => {
        const res = await fetch('https://fitnessapp-api-ln8u.onrender.com/users/details', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data?.user?._id) {
            setUser({ id: data.user._id });
        } else {
            setUser({ id: null });
        }
    };

    return (
        <Container
            fluid
            className="p-4  shadow d-flex justify-content-center align-items-center vh-100"
            style={{
                background: 'linear-gradient(135deg, #ff7f00 50%, #555 50%)',
            }}
        >
            <div
                className="p-5 rounded shadow-lg"
                style={{
                    maxWidth: '420px',
                    width: '100%',
                    backgroundColor: '#f7f7f7',
                    border: '2px solid #ff7f00'
                }}
            >
                <h2
                    className="text-center mb-4"
                    style={{
                        color: '#ff7f00',
                        fontWeight: '700',
                        letterSpacing: '1px'
                    }}
                >
                    Login
                </h2>

                <Form onSubmit={authenticate}>
                    <Form.Group controlId="userEmail" className="mb-3">
                        <Form.Label style={{ color: '#333' }}>Email address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={{ borderColor: '#ccc' }}
                        />
                    </Form.Group>

                    <Form.Group controlId="password" className="mb-3">
                        <Form.Label style={{ color: '#333' }}>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ borderColor: '#ccc' }}
                        />
                    </Form.Group>

                    <Button
                        type="submit"
                        className="w-100"
                        disabled={!isActive || submitting}
                        style={{
                            backgroundColor: '#ff7f00',
                            border: 'none',
                            color: '#fff',
                            fontWeight: '600',
                            letterSpacing: '0.5px'
                        }}
                    >
                        {submitting ? 'Signing in…' : 'Login'}
                    </Button>
                </Form>
            </div>
        </Container>
    );
}
