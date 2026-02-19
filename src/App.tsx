// src/App.tsx
import { useEffect, useState } from 'react'; // <--- Import Hooks
import './App.css';
import ProjectCard from './components/ProjectCard';
import ProjectForm from './components/ProjectForm';

// Define what a "Project" looks like coming from the API
interface Project {
  id: string;
  name: string;
  status: string;      // In DB it's just a string
  start_date: string;  // API returns dates as ISO strings
  client?: {           // The nested client object (optional)
    name: string;
  };
}

function App() {
  // 1. STATE (The Variable)
  // "projects" is the data. "setProjects" is the function to update it.
  // PowerApps: var projects = []
  const [projects, setProjects] = useState<Project[]>([]);
  
  // State for loading status (Spinners are cool!)
  const [isLoading, setIsLoading] = useState(true);
  
  // 2. EFFECT (The Trigger)
  // PowerApps: App.OnStart
  useEffect(() => {
    // Define the function to get data
    const fetchProjects = async () => {
      try {
        // REPLACE THIS URL WITH YOUR LIVE RENDER URL
        // Example: https://project-api-xv23.onrender.com/projects
        const response = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
        const data = await response.json();
        
        // Update the variable
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setIsLoading(false); // Stop loading spinner
      }
    };

    // Call it immediately
    fetchProjects();
  }, []); // <--- The empty array [] means "Run only once on load"

  // Handle New Project Creation (Called by the child component)
  const handleProjectCreated = (newProject: Project) => {
    // Add the new project to our existing list
    setProjects(prevProjects => [...prevProjects, newProject]);
  };

  // Handle Project Deletion (Called by the child component)
  const handleDeleteProject = async (id: string) => {
    // Confirm deletion with the user
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      // REPLACE WITH YOUR URL
      const response = await fetch(`${import.meta.env.VITE_API_URL}/projects/${id}`, {
        method: 'DELETE',
        headers: {
          'x-api-key': 'SuperSecureKey2026!' // Don't forget the API key if your backend requires it
        }
      });

      // Update State (remove from list without refreshing)
      // "Keep projects where the ID is NOT the one we just deleted"
      setProjects(projects.filter(p => p.id !== id));
    
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };


// 3. RENDER (The UI)
  return (
    <div className="app-container">
      <h1>My Live Projects</h1>

      {/* The "Form" Component */}
      {/* We pass a function down to the form. This is how the child talks to the parent! */}
      <ProjectForm onProjectCreated={handleProjectCreated} />
      
      {/* Show simple loading text if waiting */}
      {isLoading ? (
        <p>Loading projects...</p>
      ) : (
        <div className="card-grid">
          {/* 
             The "Gallery" Logic:
             Take the array of projects and turn each one into a <ProjectCard> 
          */}
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} // React needs a unique ID for performance
              id={project.id} // Pass the ID for deletion
              name={project.name}
              status={project.status as "Planned" | "Active" | "Completed"} 
              // Handle cases where client might be missing (optional chaining)
              clientName={project.client?.name || "No Client"} 
              // Format the ugly ISO date string
              startDate={new Date(project.start_date).toLocaleDateString()} 
              onDelete={handleDeleteProject} // Pass the delete function to the card
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;