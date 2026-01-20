import { useState } from 'react'
import NewProject from './components/NewProject'
import Sidebar from './components/SideBar'
import NoProjectSelected from './components/NoProjectSelected'
import SelectedProject from './components/SelectedProject'

const App = () => {
const [projectsList, setProjectsList] = useState({
  selectedProjectId: undefined,
  projects: [],
  tasks: []
})

const handleAddNewProject = () => {
  setProjectsList(prevprojects=>{
    return{
      ...prevprojects,
      selectedProjectId: null
    }
  })
}
const handeCancelAddProject = () => {
  setProjectsList(prevprojects=>{
    return{
      ...prevprojects,
      selectedProjectId: undefined
    }
  })
}

const handleAddProject = (projectData) => {
  setProjectsList(prevprojects=>{
    const newProject = {
      ...projectData,
      id: Date.now(),
    }

    return{
      ...prevprojects,
      selectedProjectId: undefined,
      projects: [...prevprojects.projects, newProject]
    }
  })
}

const handleSelectProject = (id) => {
    setProjectsList((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
      };
    });
  }

  function handleDeleteProject() {
    setProjectsList((prevState) => {
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.selectedProjectId
        ),
      };
    });
  }

  function handleAddTask(text) {
    setProjectsList((prevState) => {
      const taskId = Date.now();
      const newTask = {
        text: text,
        projectId: prevState.selectedProjectId,
        id: taskId,
      };

      return {
        ...prevState,
        tasks: [newTask, ...prevState.tasks],
      };
    });
  }

  function handleDeleteTask(id) {
    setProjectsList((prevState) => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter((task) => task.id !== id),
      };
    });
  }

   const selectedProject = projectsList.projects.find(
    (project) => project.id === projectsList.selectedProjectId
  );

let content= <SelectedProject 
  project={selectedProject}
  onDelete={handleDeleteProject} 
  onAddTask={handleAddTask}
  onDeleteTask={handleDeleteTask}
  tasks={projectsList.tasks} />;

if(projectsList.selectedProjectId === undefined) {
  content = <NoProjectSelected onAddProjectClick={handleAddNewProject} />
} else if(projectsList.selectedProjectId === null) {
  content = <NewProject onAdd={handleAddProject} onCancel={handeCancelAddProject} />
}

  return (
    <main className="h-screen my-8 flex gap-8">
      <Sidebar 
      onAddProjectClick={handleAddNewProject} 
      projects={projectsList.projects} 
      onSelectProject={handleSelectProject}
      selectedProjectId={projectsList.selectedProjectId}
      />
      {content}
    </main>
  )
}

export default App