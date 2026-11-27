import { useState, useEffect } from "react";
import "../styles/Certification.scss";

export default function Certifications() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'ArrowLeft') {
                setCurrentIndex(prev => (prev - 1 + certifications.length) % certifications.length);
            } else if (e.key === 'ArrowRight') {
                setCurrentIndex(prev => (prev + 1) % certifications.length);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);
    const certifications = [
        { id: 1, name: "Application Security for Developers and DevOps Professionals", img: `${import.meta.env.BASE_URL}ApplicationSecurityDevelopersDevOpsProfessionals.png`, number: "6L8OHQ3VK748", date_issued: "March 02, 2026", expiry_date: "No Expiry", display_name: "Application Security for Developers and DevOps Professionals", img_type: "PNG image - 508 KB", issued_by: "IBM-Coursera" },
        { id: 2, name: "Monitoring and Observability for Development and DevOps", img: `${import.meta.env.BASE_URL}MonitoringObservabilityDevelopmentDevOps.png`, number: "VPGCAFAO6LTD", date_issued: "March 04, 2026", expiry_date: "No Expiry", display_name: "Monitoring & Observability for Development and DevOps", img_type: "PNG image - 506 KB", issued_by: "IBM-Coursera" }
    ]
    return (
        <>
            <div className="top-bar">
                <span className="title">Certifications</span>
                <div title="Gallery View" className="view-container">
                    <img title="Gallery View" className="view" src={`${import.meta.env.BASE_URL}gallery.png`}>
                    </img>
                </div>
            </div>
            <div className="certification-container">
                <div className="certification-photo-container">
                    <div className="photo-container">
                        <img
                            className="image-certification"
                            src={certifications[currentIndex].img}
                            alt={certifications[currentIndex].name}
                        ></img>
                    </div>
                    <div className="slider-photo-frame">
                        {certifications.map((certification, index) => (

                            <div
                                key={certification.id}
                                className={`photo-holders ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(index)}
                            >
                                <img className="photo-holders-img" src={certification.img}></img>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="right-sidebar">
                    <div className="info-container">
                        <div className="info-container-left">
                            <div className="info-container-img-container">
                                <img className="photo-holders-img" src={certifications[currentIndex].img}></img>
                            </div>
                        </div>
                        <div className="info-container-right">
                            <span className="info-container-name-text">
                                {certifications[currentIndex].display_name}
                            </span>
                            <span className="info-container-img-type-text">
                                {certifications[currentIndex].img_type}
                            </span>
                        </div>
                    </div>
                    <div className="certification-info-container">
                        <span className="certifications-info-text">Information</span>
                        <div className="certification-name-holder">
                            <span className="certification-name">Name</span>
                            <span className="certification-name-answers">{certifications[currentIndex].name}</span>
                        </div>
                        <div className="certification-divider"></div>
                        <div className="certification-number-holder">
                            <span className="certification-number">Number</span>
                            <span className="certification-number-answers">{certifications[currentIndex].number}</span>
                        </div>
                        <div className="certification-divider"></div>
                        <div className="certification-date-issued-holder">
                            <span className="certification-date-issued">Date issued</span>
                            <span className="certification-date-issued-answers">{certifications[currentIndex].date_issued}</span>
                        </div>
                        <div className="certification-divider"></div>
                        <div className="certification-expiry-date-holder">
                            <span className="certification-expiry-date">Expiry date</span>
                            <span className="certification-expiry-date-answers">{certifications[currentIndex].expiry_date}</span>
                        </div>
                        <div className="certification-divider"></div>
                        <div className="certification-issued-by-holder">
                            <span className="certification-issued-by">Issued by</span>
                            <span className="certification-issued-by-answers">{certifications[currentIndex].issued_by}</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}