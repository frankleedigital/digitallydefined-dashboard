// src/components/quiz/QuizResultCard.jsx
// The payoff screen. This is the lead magnet delivering its value — the roadmap,
// the business model, and the first step, on screen, no email required.

import React from "react";
import { brutalBorder, brutalHeading, theme } from "../../theme";
import { Link } from "react-router-dom";
import { getBlueprint } from "../../lib/quiz/blueprints.js";

const styles = {
  wrap: { maxWidth: "680px", margin: "0 auto", padding: "1.5rem 1.25rem 2.5rem" },
  eyebrow: {
    fontSize: "0.68rem",
    fontWeight: 800,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: theme.colors.orange,
    fontFamily: theme.fonts.heading,
    display: "block",
    marginBottom: "0.5rem",
  },
  title: {
    ...brutalHeading,
    fontSize: "clamp(1.6rem, 5.5vw, 2.4rem)",
    lineHeight: 1.1,
    margin: "0 0 0.6rem",
  },
  tagline: {
    fontFamily: theme.fonts.heading,
    fontWeight: 700,
    fontStyle: "italic",
    fontSize: "1rem",
    color: theme.colors.aquaBlue,
    margin: "0 0 1rem",
  },
  description: {
    fontSize: "1rem",
    lineHeight: 1.65,
    margin: "0 0 1.5rem",
  },
  block: {
    border: brutalBorder,
    backgroundColor: theme.colors.panel,
    padding: "1.1rem 1.25rem",
    marginBottom: "1rem",
  },
  blockTitle: {
    fontSize: "0.68rem",
    fontWeight: 800,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: theme.colors.muted,
    fontFamily: theme.fonts.heading,
    margin: "0 0 0.75rem",
  },
  bpBlock: {
    border: brutalBorder,
    borderLeft: "5px solid " + theme.colors.orange,
    backgroundColor: "#FFF9FC",
    padding: "1.1rem 1.25rem",
    marginBottom: "1rem",
  },
  bpTitle: {
    fontSize: "0.68rem",
    fontWeight: 800,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: theme.colors.orange,
    fontFamily: theme.fonts.heading,
    margin: "0 0 0.6rem",
  },
  bpText: {
    fontSize: "0.95rem",
    lineHeight: 1.65,
    margin: 0,
  },
  metaGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "0.75rem",
    marginBottom: "1rem",
  },
  metaCard: {
    border: brutalBorder,
    backgroundColor: "#FFFFFF",
    padding: "0.85rem 1rem",
  },
  metaLabel: {
    fontSize: "0.62rem",
    fontWeight: 800,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: theme.colors.muted,
    fontFamily: theme.fonts.heading,
    display: "block",
    marginBottom: "0.35rem",
  },
  metaValue: {
    fontSize: "0.9rem",
    lineHeight: 1.5,
    margin: 0,
    fontWeight: 600,
  },
  scoreRow: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "1rem",
  },
  scoreNum: {
    fontFamily: theme.fonts.heading,
    fontWeight: 900,
    fontSize: "2.4rem",
    color: theme.colors.orange,
    lineHeight: 1,
  },
  scoreLabel: {
    fontSize: "0.78rem",
    color: theme.colors.muted,
    lineHeight: 1.4,
  },
  step: {
    display: "flex",
    gap: "0.75rem",
    padding: "0.5rem 0",
    borderBottom: "1px solid rgba(17,17,17,0.08)",
    fontSize: "0.95rem",
    lineHeight: 1.55,
  },
  stepLast: { borderBottom: "none" },
  stepNum: {
    fontFamily: theme.fonts.heading,
    fontWeight: 800,
    color: theme.colors.orange,
    minWidth: "1.2rem",
  },
  firstStep: {
    fontSize: "1rem",
    lineHeight: 1.6,
    fontWeight: 700,
    margin: 0,
  },
  pathItem: {
    fontSize: "0.92rem",
    lineHeight: 1.6,
    padding: "0.3rem 0",
    display: "flex",
    gap: "0.6rem",
  },
  pathTick: { color: theme.colors.orange, fontWeight: 800 },
  planStep: {
    display: "flex",
    gap: "0.75rem",
    padding: "0.5rem 0",
    borderBottom: "1px solid rgba(17,17,17,0.08)",
    fontSize: "0.92rem",
    lineHeight: 1.55,
  },
  planStepLast: { borderBottom: "none" },
  riskItem: {
    fontSize: "0.9rem",
    lineHeight: 1.55,
    padding: "0.3rem 0",
    display: "flex",
    gap: "0.6rem",
    color: "#C20F0A",
  },
  riskTick: { fontWeight: 800, color: "#C20F0A" },
  ctaRow: { display: "grid", gap: "0.65rem", marginTop: "1.5rem" },
  cta: {
    display: "block",
    textAlign: "center",
    padding: "0.95rem 1.5rem",
    backgroundColor: theme.colors.orange,
    color: "#111111",
    border: brutalBorder,
    borderRadius: 0,
    fontFamily: theme.fonts.heading,
    fontWeight: 800,
    fontSize: "0.95rem",
    textDecoration: "none",
    cursor: "pointer",
  },
  ctaSecondary: {
    display: "block",
    textAlign: "center",
    padding: "0.9rem 1.5rem",
    backgroundColor: theme.colors.card,
    color: theme.colors.textPrimary,
    border: brutalBorder,
    borderRadius: 0,
    fontFamily: theme.fonts.body,
    fontWeight: 700,
    fontSize: "0.9rem",
    textDecoration: "none",
  },
  fine: {
    fontSize: "0.75rem",
    color: theme.colors.muted,
    marginTop: "1rem",
    lineHeight: 1.55,
  },
};

export default function QuizResultCard({ persona, personaKey, blueprint, confidence, onRestart }) {
  if (!persona) return null;

  const bp = blueprint || getBlueprint(personaKey || "builder");
  const steps = Array.isArray(persona.steps) ? persona.steps : [];

  return (
    <div style={styles.wrap}>
      <span style={styles.eyebrow}>Your result</span>
      <h1 style={styles.title}>{persona.title}</h1>
      {persona.tagline && <p style={styles.tagline}>{persona.tagline}</p>}
      <p style={styles.description}>{persona.description}</p>

      {persona.recommendedFirstStep && (
        <div style={styles.block}>
          <p style={styles.blockTitle}>Your first move</p>
          <p style={styles.firstStep}>{persona.recommendedFirstStep}</p>
        </div>
      )}

      {persona.businessModel && (
        <div style={styles.block}>
          <p style={styles.blockTitle}>Your business model</p>
          <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.6 }}>{persona.businessModel}</p>
        </div>
      )}

      {bp && (
        <>
          <div style={styles.bpBlock}>
            <p style={styles.bpTitle}>Your specific recommendation</p>
            <p style={styles.bpText}>{bp.businessRecommendation}</p>
          </div>

          <div style={styles.metaGrid}>
            <div style={styles.metaCard}>
              <span style={styles.metaLabel}>Traffic source</span>
              <p style={styles.metaValue}>{bp.trafficSource}</p>
            </div>
            <div style={styles.metaCard}>
              <span style={styles.metaLabel}>Product type</span>
              <p style={styles.metaValue}>{bp.productType}</p>
            </div>
            <div style={styles.metaCard}>
              <span style={styles.metaLabel}>Business model</span>
              <p style={styles.metaValue}>{bp.businessModel}</p>
            </div>
          </div>

          <div style={styles.scoreRow}>
            <div style={styles.scoreNum}>{bp.opportunityScore}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "0.85rem" }}>Opportunity score</div>
              <div style={styles.scoreLabel}>{bp.revenuePotential}</div>
            </div>
          </div>

          {Array.isArray(bp.actionPlan) && bp.actionPlan.length > 0 && (
            <div style={styles.block}>
              <p style={styles.blockTitle}>Your 30-day action plan</p>
              {bp.actionPlan.map((step, i) => (
                <p key={step + i} style={{ ...styles.planStep, ...(i === bp.actionPlan.length - 1 ? styles.planStepLast : null) }}>
                  <span style={styles.stepNum}>{i + 1}</span>
                  <span>{step}</span>
                </p>
              ))}
            </div>
          )}

          {Array.isArray(bp.riskFactors) && bp.riskFactors.length > 0 && (
            <div style={styles.block}>
              <p style={styles.blockTitle}>Risk factors to watch</p>
              {bp.riskFactors.map((r, i) => (
                <p key={r + i} style={styles.riskItem}>
                  <span style={styles.riskTick}>!</span>
                  <span>{r}</span>
                </p>
              ))}
            </div>
          )}

          {bp.monetizationPath && (
            <div style={styles.block}>
              <p style={styles.blockTitle}>Best monetization path</p>
              <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.6 }}>{bp.monetizationPath}</p>
            </div>
          )}
        </>
      )}

      {steps.length > 0 && (
        <div style={styles.block}>
          <p style={styles.blockTitle}>Your roadmap</p>
          {steps.map((step, i) => (
            <p key={step + i} style={{ ...styles.step, ...(i === steps.length - 1 ? styles.stepLast : null) }}>
              <span style={styles.stepNum}>{i + 1}</span>
              <span>{step}</span>
            </p>
          ))}
        </div>
      )}

      {Array.isArray(persona.recommendedPathways) && persona.recommendedPathways.length > 0 && (
        <div style={styles.block}>
          <p style={styles.blockTitle}>Ways to take it further</p>
          {persona.recommendedPathways.map((p) => (
            <p key={p} style={styles.pathItem}>
              <span style={styles.pathTick}>→</span>
              <span>{p}</span>
            </p>
          ))}
        </div>
      )}

      <div style={styles.ctaRow}>
        <a
          href="#recommended-offer"
          style={styles.cta}
        >
          View Your Persona Starter Offer ↓
        </a>
        <a
          href="/10x-roi-calculator.html"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.ctaSecondary}
        >
          Launch 10X Asset ROI Calculator ↗
        </a>
        {onRestart && (
          <a href="/quiz" onClick={onRestart} style={styles.ctaSecondary}>
            Retake the quiz
          </a>
        )}
      </div>

      {typeof confidence === "number" && confidence > 0 && (
        <p style={styles.fine}>
          Your answers pointed {Math.round(confidence * 100)}% toward this path.
          {" "}Your roadmap and first three steps are also in your inbox if you
          added an email.
        </p>
      )}
    </div>
  );
}
