import { useState } from 'react';
import InputFieldValidation from '../first-assignment/input-field-validation';
import MovingCar from '../second-assignment/moving-car';
import ShoppingCart from '../third-assignment/shopping-cart';
import ShareMarketAssignment from '../fourth-assignment/share-market-assignment';

function Menu() {
    const [activeAssignment, setActiveAssignment] = useState(1);

    return (
        <div style={{ padding: '20px' }}>
            <h1>React Assignments</h1>
            
            {/* Menu Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
                <button
                    onClick={() => setActiveAssignment(1)}
                    style={{
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: activeAssignment === 1 ? '#007bff' : '#ccc',
                        color: activeAssignment === 1 ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Assignment 1 - Input Validation
                </button>
                
                <button
                    onClick={() => setActiveAssignment(2)}
                    style={{
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: activeAssignment === 2 ? '#007bff' : '#ccc',
                        color: activeAssignment === 2 ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Assignment 2 - Moving Car
                </button>
                
                <button
                    onClick={() => setActiveAssignment(3)}
                    style={{
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: activeAssignment === 3 ? '#007bff' : '#ccc',
                        color: activeAssignment === 3 ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Assignment 3 - Shopping Cart
                </button>

                    <button
                    onClick={() => setActiveAssignment(4)}
                    style={{
                        padding: '10px 20px',
                        fontSize: '16px',
                        backgroundColor: activeAssignment === 4 ? '#007bff' : '#ccc',
                        color: activeAssignment === 4 ? 'white' : 'black',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Assignment 4 - Share Market Assignment
                </button>
            </div>

            {/* Assignment Content */}
            <div style={{ 
                padding: '20px', 
                border: '1px solid #ddd',
                borderRadius: '4px',
                backgroundColor: '#f9f9f9'
            }}>
                {activeAssignment === 1 && <InputFieldValidation />}
                {activeAssignment === 2 && <MovingCar />}
                {activeAssignment === 3 && <ShoppingCart />}
                {activeAssignment === 4 && <ShareMarketAssignment />}
            </div>
        </div>
    );
}

export default Menu;