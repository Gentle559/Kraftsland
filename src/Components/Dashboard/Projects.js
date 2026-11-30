import React from 'react'
import projects from './project-data.json'

function Projects() {
  return (
    <div>
          <div className='project'>
      {projects.map((project) => (
        <div key={project.id} className="project-card">
        <div className='intro'>
            <p><small>Entry level</small></p>
            <span> <p><small>- {project.time}</small></p></span>
        </div>
        <div>        <h3>{project.name}</h3>
        <span><small>{project.status} , {project.location}, Still selecting</small></span>
        </div>
        <div>
        <p> {project.description}</p>
       
        </div>

         <div className='intro'> 
          <p> ₦{project.price}</p>
          <p> {project.projects}</p>
          <button>Apply Now</button>
          </div>
         
        </div>
      ))}
    </div>
    </div>
  )
}

export default Projects
