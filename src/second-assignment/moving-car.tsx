import { useState, useEffect } from 'react';
import carImage from '../assets/car.jpg';

function MovingCar() {
    const [position, setPosition] = useState(0);
    const [isMoving, setIsMoving] = useState(false);

    useEffect(() => {
        if (!isMoving) return;

        const interval = setInterval(() => {
            setPosition((prevPosition) => {
                if (prevPosition >= 80) {
                    // Reached the end, stop moving
                    setIsMoving(false);
                    return prevPosition;
                }
                return prevPosition + 1;
            });
        }, 20);

        return () => clearInterval(interval);
    }, [isMoving]);

    const handleStartDriving = () => {
        setIsMoving(true);
        setPosition(0);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Moving Car</h2>
            
            <div style={{ 
                height: '100px', 
                border: '2px solid #333',
                position: 'relative',
                marginBottom: '20px',
                backgroundColor: '#f0f0f0'
            }}>
                <div style={{
                    position: 'absolute',
                    left: `${position}%`,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    transition: 'transform 0.3s'
                }}>
                    <img 
                        src={carImage}
                        alt="car" 
                        style={{ width: '80px', height: 'auto' }}
                    />
                </div>
            </div>

            <button 
                onClick={handleStartDriving}
                disabled={isMoving}
                style={{
                    padding: '10px 20px',
                    fontSize: '16px',
                    cursor: isMoving ? 'not-allowed' : 'pointer',
                    backgroundColor: isMoving ? '#ccc' : '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                }}
            >
                {isMoving ? 'Driving...' : 'Start Driving'}
            </button>
        </div>
    );
}

export default MovingCar;