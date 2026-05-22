import React, { useState } from 'react';

export default function ExampleUseState() {
    const [name, setName] = useState('');

    const handleChange = (event) => {
        setName(event.target.value);
    };

    return (
        <div>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={handleChange}
            />
            <p>Hello, {name}!</p>
        </div>
    );
}