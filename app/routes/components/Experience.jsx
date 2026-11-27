import { useState } from "react"
import '../styles/Experience.scss';

export default function Experience() {
    const [selectedId, setSelectedId] = useState(null);

    const experiences = [

        { id: 1, name: "Bharti Airtel Ltd.", position: "Associate Engineer", skills: "React, Next.js, TypeScript", startdate: "Sep 23, 2024", enddate: "Present", src: "" },
        { id: 2, name: "Softpro India Computer Technologies", position: "Software Trainee", skills: "Java Core, C sharp, .NET MVC", startdate: "Oct 08, 2020", enddate: "May 14, 2021", src: "" },
    ]

    return (
        <>
            <div className="top-bar">
                <span className="title">Experience</span>
                <div title="List View" className="view-container">
                    <img title="List View" className="view" src={`${import.meta.env.BASE_URL}list.png`}>
                    </img>
                </div>
            </div>
            <div className="info-bar">
                <div className="info-bar__name">Name</div>
                <div className="info-bar__skills">| Skills</div>
                <div className="info-bar__date-started">| Start Date</div>
                <div className="info-bar__date-ended">| End Date</div>
            </div>
            <div className="divider-horizontal"></div>
            <div className="exp-container">
                {experiences.map((experience, index) => (
                    <div
                        key={experience.id}
                        className={`exp-holder ${index % 2 === 0 ? "exp-holder__white" : "exp-holder__black"}
                    ${selectedId === experience.id ? "exp-holder__onselected" : ""}`}
                        onClick={() => setSelectedId(experience.id)}
                    >
                        <div className="exp-holder__img-container">
                            <img className="exp-holder__img" src={experience.src} alt={experience.name} title={experience.name} />
                        </div>
                        <span className={`exp-holder__text-name ${selectedId === experience.id ? "onselected" : ""}`} title={experience.position}>{experience.name}</span>
                        <span className={`exp-holder__text-skills ${selectedId === experience.id ? "onselected" : ""}`}>{experience.position}</span>
                        <span className={`exp-holder__text-dates ${selectedId === experience.id ? "onselected" : ""}`}>{experience.startdate}</span>
                        <span className={`exp-holder__text-datee ${selectedId === experience.id ? "onselected" : ""}`}>{experience.enddate}</span>
                    </div>
                ))}
            </div>
        </>
    )
}