// src/components/ProjectCard.tsx
import React from 'react';
import './ProjectCard.css';

// 1. Define the type for the props (Input Properties)
interface ProjectCardProps {
    id: string;
    name: string;
    status: "Planned" | "Active" | "Completed";
    clientName: string;
    startDate: string;
    onDelete: (id: string) => void; // Function to call when delete button is clicked
}

// 2. The Component Function
// React passes the data inside a "props" object. We can destructure it for easier access.
const ProjectCard: React.FC<ProjectCardProps> = ({ id, name, status, clientName, startDate, onDelete }) => {

    // Logic: Determine color based on status (Like a PowerApps If condition)
    const getStatusColor = (status: string) => {
        if (status === "Active") return "green";
        if (status === "Completed") return "blue";
        return "gray"; // For Planned or any other status
    };

    return (
        <div className="project-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <h3>{name}</h3>
                {/* DELETE BUTTON */}
                <button
                    onClick={() => onDelete(id)} // When clicked, call the onDelete function with this project's id
                    style={{
                        background: 'red',
                        color:  'white',
                        border: 'none',
                        padding: '5px 10px',
                        cursor: 'pointer'
                    }}
                    >
                    X
                </button>
            </div>
            
            <p><strong>Client:</strong> {clientName}</p>
            <p><strong>Start:</strong> {startDate}</p>

            {/* Inline style for dynamic color */}
            <div style={{
                color: 'white',
                backgroundColor: getStatusColor(status),
                padding: '5px',
                borderRadius: '5px',
                display: 'inline-block',
                marginTop: '10px'
            }}>
                {status}
            </div>
        </div>
    );
};

export default ProjectCard;