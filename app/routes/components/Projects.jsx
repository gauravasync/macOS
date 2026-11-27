import { useState } from "react";
import "../styles/Projects.scss";

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        { id: 1, name: "College Students App", link: "https://github.com/gauravasync/college-students-app", img: "/" },
        { id: 2, name: "College Admin App", link: "https://github.com/gauravasync/college-admin-app", img: "/" },
        { id: 2, name: "DayTodayIndia News App", link: "https://github.com/gauravasync/day-today-india ", img: "/" },
    ]

    const handleProjectClick = (url, id) => {
        setSelectedProject(id);
        window.open(url, "");
    }
    return (
        <>
            <div className="top-bar">
                <span className="title">Projects</span>
                <div title="Icon View" className="view-container">
                    <img title="Icon View" className="view" src={`${import.meta.env.BASE_URL}Icon.png`}>
                    </img>
                </div>
            </div>
            <div className="projects-container">
                <div className="projects-flex-wrapper">
                    {projects.map((project) => (
                        <div
                            onClick={() => handleProjectClick(project.link, project.id)}
                            className="projects-details-container">
                            <div className={`projects-image-container ${selectedProject == project.id ? "selected" : ""}`}>
                                <img className="project-image" src={project.img} />
                            </div>
                            <span className={`project-name-text ${selectedProject == project.id ? "selected" : ""}`}>
                                {project.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}