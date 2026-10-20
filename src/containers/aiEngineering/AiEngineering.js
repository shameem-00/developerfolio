import React, { useContext } from "react";
import "./AiEngineering.scss";
import { Fade } from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import { aiEngineeringSection } from "../../portfolio";

export default function AiEngineering() {
  const { isDark } = useContext(StyleContext);

  if (!aiEngineeringSection || !aiEngineeringSection.display) {
    return null;
  }

  const { title, subtitle, caseStudy } = aiEngineeringSection;

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="ai-section" id="ai-engineering">
        <h1 className="ai-heading">{title}</h1>
        <p className={isDark ? "dark-mode ai-subtitle" : "ai-subtitle"}>
          {subtitle}
        </p>

        <div className={isDark ? "ai-case-card ai-card-dark" : "ai-case-card"}>
          <div className="ai-card-header">
            <div className="ai-tags-group">
              <span className="ai-tag featured">PRODUCTION CASE STUDY</span>
              <span className="ai-tag">{caseStudy.project}</span>
            </div>
            <div className="ai-tags-group">
              {caseStudy.tools.map((tool, idx) => (
                <span key={idx} className="ai-tag tool">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <h3 className="ai-case-title">{caseStudy.title}</h3>

          <div className="ai-grid">
            <div className="ai-item-block">
              <div className="ai-item-header">
                <span className="ai-item-icon">
                  <i className="fas fa-crosshairs"></i>
                </span>
                <h4 className="ai-item-title">Problem</h4>
              </div>
              <p className="ai-item-text">{caseStudy.problem}</p>
            </div>

            <div className="ai-item-block">
              <div className="ai-item-header">
                <span className="ai-item-icon">
                  <i className="fas fa-sitemap"></i>
                </span>
                <h4 className="ai-item-title">Workflow</h4>
              </div>
              <p className="ai-item-text">{caseStudy.workflow}</p>
            </div>

            <div className="ai-item-block">
              <div className="ai-item-header">
                <span className="ai-item-icon">
                  <i className="fas fa-code-branch"></i>
                </span>
                <h4 className="ai-item-title">Implementation</h4>
              </div>
              <p className="ai-item-text">{caseStudy.implementation}</p>
            </div>

            <div className="ai-item-block">
              <div className="ai-item-header">
                <span className="ai-item-icon">
                  <i className="fas fa-vial-circle-check"></i>
                </span>
                <h4 className="ai-item-title">Verification</h4>
              </div>
              <p className="ai-item-text">{caseStudy.verification}</p>
            </div>
          </div>

          <div className="ai-outcome-container">
            <div className="ai-outcome-header">
              <span className="ai-item-icon">
                <i className="fas fa-chart-line"></i>
              </span>
              <h4 className="ai-outcome-title">Outcome & Engineering Judgment</h4>
            </div>
            <p className="ai-outcome-text">
              {caseStudy.outcome}
            </p>
          </div>
        </div>
      </div>
    </Fade>
  );
}
