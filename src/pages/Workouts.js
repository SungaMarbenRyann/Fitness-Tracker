import { useEffect, useState, useContext } from 'react';
import { Button, Table, Stack, Container, Card } from 'react-bootstrap';
import AddWorkoutModal from '../components/AddWorkoutModal';
import UserContext from '../UserContext';

const BASE_URL = 'https://fitnessapp-api-ln8u.onrender.com/workouts';

export default function Workouts() {
    const { notyf } = useContext(UserContext);
    const [loading, setLoading] = useState(true);
    const [workouts, setWorkouts] = useState([]);
    const [showAdd, setShowAdd] = useState(false);

    const fetchWorkouts = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${BASE_URL}/getMyWorkouts`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            const data = await res.json();
            if (!res.ok) {
                notyf.error(data.message || 'Failed to load workouts');
                setLoading(false);
                return;
            }
            setWorkouts(data.workouts || []);
        } catch (e) {
            console.error(e);
            notyf.error('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWorkouts();
    }, []);

    const handleAdded = (newWorkout) => {
        setWorkouts((prev) => [newWorkout, ...prev]);
    };

    return (
        <Container
            fluid
            className="py-5"
            style={{
                background: 'linear-gradient(135deg, #ff7f00 50%, #555 50%)',
                minHeight: '100vh',
            }}
        >
            <Container
                className="p-4 rounded shadow-lg bg-light"
                style={{
                    maxWidth: '900px',
                    backgroundColor: '#f7f7f7',
                    border: '2px solid #ff7f00',
                }}
            >
                <Stack direction="horizontal" className="mb-4" gap={3}>
                    <h2
                        className="mb-0"
                        style={{
                            color: '#ff7f00',
                            fontWeight: '700',
                            letterSpacing: '0.5px',
                        }}
                    >
                        My Workouts
                    </h2>
                    <div className="ms-auto">
                        <Button
                            onClick={() => setShowAdd(true)}
                            style={{
                                backgroundColor: '#ff7f00',
                                border: 'none',
                                fontWeight: '600',
                                letterSpacing: '0.5px',
                            }}
                        >
                            + Add Workout
                        </Button>
                    </div>
                </Stack>

                {loading ? (
                    <p style={{ color: '#555', textAlign: 'center' }}>Loading…</p>
                ) : workouts.length === 0 ? (
                    <p style={{ color: '#555', textAlign: 'center' }}>
                        No workouts yet. Click <strong>&ldquo;Add Workout&rdquo;</strong> to create one.
                    </p>
                ) : (
                    <Card className="shadow-sm border-0">
                        <Table hover responsive className="mb-0">
                            <thead
                                style={{
                                    backgroundColor: '#ff7f00',
                                    color: '#fff',
                                }}
                            >
                                <tr>
                                    <th>Name</th>
                                    <th>Duration</th>
                                    <th>Status</th>
                                    <th>Date Added</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workouts.map((w) => (
                                    <tr key={w._id}>
                                        <td style={{ color: '#333' }}>{w.name}</td>
                                        <td style={{ color: '#333' }}>{w.duration}</td>
                                        <td
                                            style={{
                                                color:
                                                    w.status === 'Completed'
                                                        ? 'green'
                                                        : '#ff7f00',
                                                fontWeight: '500',
                                            }}
                                        >
                                            {w.status}
                                        </td>
                                        <td style={{ color: '#666' }}>
                                            {new Date(w.dateAdded).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card>
                )}
            </Container>

            <AddWorkoutModal
                show={showAdd}
                onClose={() => setShowAdd(false)}
                onAdded={handleAdded}
            />
        </Container>
    );
}
