// src/components/ProjectForm.tsx
import React, { useState } from 'react';
import './ProjectCard.css'; // Reusing existing CSS or create ProjectForm.css


// Define what the Parent passes down to us
interface ProjectFormProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onProjectCreated: (newProject: any) => void; // A function that accepts the new project
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onProjectCreated }) => {
    // Local State (Only this component cares about these inputs)
    const [name, setName] = useState("");
    const [startDate, setStartDate] = useState("");
    const [clientId, setClientId] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!name || !startDate || !clientId) return alert("Please fill all fields");

        const newProjectData = {
            name,
            start_date: startDate,
            clientId,
            status: "Planned"
        };

        try {
            // REPLACE WITH YOUR URL
            const response = await fetch(`${import.meta.env.VITE_API_URL}/projects`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'x-api-key': 'SuperSecureKey2026!'
                 },
                body: JSON.stringify(newProjectData)
            });

            if (response.ok) {
                const savedProject = await response.json();
                
                // 📞 Call the Parent's function!
                // "Hey App, here is the new project. Add it to your list."
                onProjectCreated(savedProject);

                // Reset inputs
                setName("");
                setStartDate("");
                setClientId("");
                alert("Project Created!");
            } else {
                alert("Error saving project");
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="project-form">
            <h3>Add New Project</h3>
            <div className="input-group">
                <label>Name</label>
                <input 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    placeholder="Project Name" 
                />
            </div>
            <div className="input-group">
                <label>Start Date</label>
                <input 
                    type="date" 
                    value={startDate} 
                    onChange={e => setStartDate(e.target.value)} 
                />
            </div>
            <div className="input-group">
                <label>Client ID</label>
                <input 
                    value={clientId} 
                    onChange={e => setClientId(e.target.value)} 
                    placeholder="UUID" 
                />
            </div>
            <button type="submit">Create</button>
        </form>
    );
};

export default ProjectForm;