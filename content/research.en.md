---
title: "Applied AI & Operational Decision Systems Research Lab | TheMiniCEO"
date: 2026-11-05
layout: hextra-home
description: "Official public directory and research laboratory page of the Applied AI & Decision Systems Lab at TheMiniCEO, directed by Amir Pazhooh (Amir Hossein Hosseini) - PI."
aliases:
  - /lab/
  - /research-lab/
  - /research-group/
---

<style>
/* Academic Lab Page Styling */
.lab-container {
  max-width: 76rem;
  margin: 0 auto;
  padding: 1.5rem 1rem 4rem;
  font-family: inherit;
  color: #1f2937;
}
.dark .lab-container {
  color: #e5e7eb;
}

/* Verification Alert Banner */
.lab-verification-banner {
  background: linear-gradient(135deg, #0284c7 0%, #2563eb 100%);
  color: #ffffff;
  padding: 1.15rem 1.5rem;
  border-radius: 1rem;
  margin-bottom: 2.5rem;
  box-shadow: 0 4px 20px rgba(37, 99, 235, 0.15);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}
.lab-verification-text {
  font-size: 0.95rem;
  line-height: 1.55;
}
.lab-verification-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  padding: 0.4rem 0.95rem;
  border-radius: 9999px;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid rgba(255, 255, 255, 0.35);
}

/* Hero Section */
.lab-hero {
  text-align: center;
  padding: 2rem 1rem 3.5rem;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 3.5rem;
}
.dark .lab-hero {
  border-bottom-color: #374151;
}
.lab-org-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #eff6ff;
  color: #1d4ed8;
  padding: 0.4rem 1.1rem;
  border-radius: 9999px;
  font-size: 0.88rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
  border: 1px solid #bfdbfe;
}
.dark .lab-org-badge {
  background: #1e293b;
  color: #93c5fd;
  border-color: #1e3a8a;
}
.lab-title {
  font-size: 2.35rem;
  font-weight: 800;
  line-height: 1.25;
  color: #0f172a;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
}
.dark .lab-title {
  color: #f8fafc;
}
@media (min-width: 768px) {
  .lab-title {
    font-size: 3.1rem;
  }
}
.lab-subtitle {
  font-size: 1.2rem;
  color: #4b5563;
  max-width: 54rem;
  margin: 0 auto 2rem;
  line-height: 1.7;
}
.dark .lab-subtitle {
  color: #9ca3af;
}
.lab-quick-meta {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: 1.5rem;
}
.lab-meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.92rem;
  color: #4b5563;
  background: #f8fafc;
  padding: 0.5rem 1rem;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
}
.dark .lab-meta-item {
  background: #1e293b;
  color: #cbd5e1;
  border-color: #334155;
}

/* Section Headings */
.lab-sec-header {
  margin-bottom: 2rem;
}
.lab-sec-kicker {
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #2563eb;
  margin-bottom: 0.35rem;
}
.dark .lab-sec-kicker {
  color: #60a5fa;
}
.lab-sec-title {
  font-size: 1.85rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
}
.dark .lab-sec-title {
  color: #f1f5f9;
}
.lab-sec-desc {
  color: #64748b;
  font-size: 1rem;
  margin-top: 0.4rem;
  max-width: 48rem;
  line-height: 1.6;
}
.dark .lab-sec-desc {
  color: #94a3b8;
}

/* PI Profile & Official Verification Card */
.pi-card {
  background: #ffffff;
  border: 2px solid #2563eb;
  border-radius: 1.25rem;
  padding: 2.25rem;
  margin-bottom: 4rem;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.08);
  position: relative;
  overflow: hidden;
}
.dark .pi-card {
  background: #111827;
  border-color: #3b82f6;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}
.pi-card-header {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}
@media (min-width: 768px) {
  .pi-card-header {
    flex-direction: row;
    align-items: flex-start;
  }
}
.pi-avatar {
  width: 6.5rem;
  height: 6.5rem;
  border-radius: 1rem;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.25rem;
  color: #ffffff;
  font-weight: 800;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
  border: 3px solid #ffffff;
}
.dark .pi-avatar {
  border-color: #1e293b;
}
.pi-info {
  flex: 1;
}
.pi-badge-role {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: #dbeafe;
  color: #1e40af;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.82rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}
.dark .pi-badge-role {
  background: #1e3a8a;
  color: #bfdbfe;
}
.pi-name {
  font-size: 1.85rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.3rem;
}
.dark .pi-name {
  color: #f8fafc;
}
.pi-role-title {
  font-size: 1.1rem;
  color: #2563eb;
  font-weight: 600;
  margin-bottom: 1rem;
}
.dark .pi-role-title {
  color: #60a5fa;
}

/* Attestation Box inside PI Card */
.pi-attestation {
  background: #f8fafc;
  border-left: 4px solid #2563eb;
  padding: 1.25rem 1.5rem;
  border-radius: 0 0.75rem 0.75rem 0;
  margin: 1.25rem 0;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #334155;
}
.dark .pi-attestation {
  background: #1e293b;
  border-left-color: #60a5fa;
  color: #cbd5e1;
}
.pi-attestation-heading {
  font-weight: 700;
  color: #1e40af;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
  font-size: 0.92rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.dark .pi-attestation-heading {
  color: #93c5fd;
}

.pi-links-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.25rem;
  font-size: 0.9rem;
}
.pi-link-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.95rem;
  border-radius: 0.5rem;
  background: #f1f5f9;
  color: #334155;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s;
  border: 1px solid #e2e8f0;
}
.dark .pi-link-badge {
  background: #1e293b;
  color: #cbd5e1;
  border-color: #334155;
}
.pi-link-badge:hover {
  background: #e2e8f0;
  color: #0f172a;
  border-color: #cbd5e1;
}
.dark .pi-link-badge:hover {
  background: #334155;
  color: #ffffff;
}
.pi-link-highlight {
  background: #eff6ff;
  color: #1d4ed8;
  border-color: #93c5fd;
  font-weight: 600;
}
.dark .pi-link-highlight {
  background: #1e3a8a;
  color: #bfdbfe;
  border-color: #3b82f6;
}

/* Research Pillars Grid */
.lab-grid-4 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 4rem;
}
@media (min-width: 768px) {
  .lab-grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
.pillar-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.75rem;
  transition: transform 0.2s, box-shadow 0.2s;
}
.dark .pillar-card {
  background: #111827;
  border-color: #1f2937;
}
.pillar-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  border-color: #93c5fd;
}
.dark .pillar-card:hover {
  border-color: #2563eb;
}
.pillar-icon {
  font-size: 1.75rem;
  margin-bottom: 1rem;
  display: inline-block;
  padding: 0.6rem;
  border-radius: 0.75rem;
  background: #eff6ff;
}
.dark .pillar-icon {
  background: #1e293b;
}
.pillar-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.65rem;
}
.dark .pillar-title {
  color: #f8fafc;
}
.pillar-desc {
  font-size: 0.94rem;
  color: #4b5563;
  line-height: 1.7;
}
.dark .pillar-desc {
  color: #9ca3af;
}

/* Publications List */
.pub-item {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.75rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.dark .pub-item {
  background: #111827;
  border-color: #1f2937;
}
.pub-item:hover {
  border-color: #93c5fd;
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.06);
}
.dark .pub-item:hover {
  border-color: #2563eb;
}
.pub-badge-verified {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: #eff6ff;
  color: #1d4ed8;
  padding: 0.25rem 0.65rem;
  border-radius: 0.375rem;
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
  border: 1px solid #bfdbfe;
}
.dark .pub-badge-verified {
  background: #1e293b;
  color: #93c5fd;
  border-color: #1e3a8a;
}
.pub-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.5rem;
  line-height: 1.45;
}
.dark .pub-title {
  color: #f8fafc;
}
.pub-authors {
  font-size: 0.94rem;
  color: #2563eb;
  margin-bottom: 0.35rem;
  font-weight: 600;
}
.dark .pub-authors {
  color: #60a5fa;
}
.pub-venue {
  font-size: 0.88rem;
  color: #64748b;
  font-style: italic;
  margin-bottom: 0.85rem;
}
.dark .pub-venue {
  color: #94a3b8;
}
.pub-abstract {
  font-size: 0.92rem;
  color: #4b5563;
  line-height: 1.7;
  margin-bottom: 1.15rem;
  background: #f8fafc;
  padding: 0.85rem 1rem;
  border-radius: 0.5rem;
  border-left: 3px solid #cbd5e1;
}
.dark .pub-abstract {
  background: #1e293b;
  color: #cbd5e1;
  border-left-color: #475569;
}
.pub-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-size: 0.85rem;
  align-items: center;
}
.pub-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  background: #eff6ff;
  padding: 0.35rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid #bfdbfe;
  transition: all 0.2s;
}
.dark .pub-btn {
  background: #1e293b;
  color: #93c5fd;
  border-color: #3b82f6;
}
.pub-btn:hover {
  background: #dbeafe;
  color: #1e40af;
}
.dark .pub-btn:hover {
  background: #1e3a8a;
  color: #ffffff;
}

/* Active Projects Section */
.project-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.75rem;
  margin-bottom: 1.5rem;
  transition: all 0.2s;
}
.dark .project-card {
  background: #111827;
  border-color: #1f2937;
}
.project-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}
.project-name {
  font-size: 1.22rem;
  font-weight: 700;
  color: #0f172a;
}
.dark .project-name {
  color: #f8fafc;
}
.project-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #a7f3d0;
}
.dark .project-status {
  background: #064e3b;
  color: #6ee7b7;
  border-color: #047857;
}
.project-summary {
  font-size: 0.95rem;
  color: #4b5563;
  line-height: 1.7;
  margin-bottom: 1rem;
}
.dark .project-summary {
  color: #9ca3af;
}
.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.project-tag {
  font-size: 0.8rem;
  background: #f1f5f9;
  color: #475569;
  padding: 0.2rem 0.65rem;
  border-radius: 0.35rem;
}
.dark .project-tag {
  background: #1e293b;
  color: #cbd5e1;
}

/* Team Grid */
.team-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 4rem;
}
@media (min-width: 640px) {
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .team-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
.team-member-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.85rem;
  padding: 1.5rem 1.25rem;
  text-align: center;
}
.dark .team-member-card {
  background: #111827;
  border-color: #1f2937;
}
.team-member-avatar {
  width: 4rem;
  height: 4rem;
  border-radius: 9999px;
  background: #e2e8f0;
  color: #1e3a8a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0 auto 0.85rem;
}
.dark .team-member-avatar {
  background: #1e293b;
  color: #93c5fd;
}
.team-member-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.2rem;
}
.dark .team-member-name {
  color: #f8fafc;
}
.team-member-role {
  font-size: 0.85rem;
  color: #2563eb;
  font-weight: 600;
  margin-bottom: 0.4rem;
}
.dark .team-member-role {
  color: #60a5fa;
}
.team-member-dept {
  font-size: 0.8rem;
  color: #64748b;
  line-height: 1.4;
}
.dark .team-member-dept {
  color: #94a3b8;
}

/* Compute & Grant Purpose Box */
.grant-box {
  background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
  border: 1px solid #bbf7d0;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 4rem;
}
.dark .grant-box {
  background: linear-gradient(135deg, #064e3b 0%, #022c22 100%);
  border-color: #047857;
}
.grant-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #166534;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.dark .grant-title {
  color: #86efac;
}
.grant-desc {
  font-size: 0.95rem;
  color: #1e3a1e;
  line-height: 1.7;
}
.dark .grant-desc {
  color: #d1fae5;
}

/* Institutional Directory Table */
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
  margin-bottom: 2rem;
}
.info-table th, .info-table td {
  padding: 0.85rem 1rem;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
}
.dark .info-table th, .dark .info-table td {
  border-bottom-color: #1f2937;
}
.info-table th {
  color: #64748b;
  font-weight: 600;
  width: 32%;
}
.dark .info-table th {
  color: #94a3b8;
}
.info-table td {
  color: #0f172a;
  font-weight: 500;
}
.dark .info-table td {
  color: #f1f5f9;
}
</style>

<div class="lab-container not-prose">

<!-- 1. OFFICIAL PUBLIC VERIFICATION HEADER -->
<div class="lab-verification-banner">
<div class="lab-verification-text">
<strong>Verified Public Institutional Directory</strong> • Laboratory & Research Unit Profile<br>
<span style="opacity: 0.9; font-size: 0.88rem;">URL: <code>https://theminiceo.ir/en/research/</code> (Open Access • No Authentication or Login Required)</span>
</div>
<div class="lab-verification-badge">
<span>✓</span> Verified Research Unit
</div>
</div>

<!-- 2. HERO / INTRODUCTION -->
<section class="lab-hero">
<div class="lab-org-badge">
<span>🏛️</span>
<span>TheMiniCEO Research Division & Laboratory Directory</span>
</div>
<h1 class="lab-title">
Applied AI & Operational Decision Systems Research Lab
</h1>
<p class="lab-subtitle">
Conducting foundational and empirical research on Dynamic Matching, Stochastic Optimization, Multi-Agent Coordination, and Foundation Model-Assisted Operational Decision Making.
</p>

<div class="lab-quick-meta">
<div class="lab-meta-item">
<span>👨‍🔬</span>
<span><strong>PI / Director:</strong> Amir Pazhooh (Amir Hossein Hosseini)</span>
</div>
<div class="lab-meta-item">
<span>🏢</span>
<span><strong>Parent Organization:</strong> TheMiniCEO</span>
</div>
<div class="lab-meta-item">
<span>📍</span>
<span><strong>Location:</strong> Tehran, Iran (Hybrid Distributed Lab)</span>
</div>
<div class="lab-meta-item">
<span>🌐</span>
<span><strong>Access:</strong> Public Directory Profile</span>
</div>
</div>
</section>

<!-- 3. PRINCIPAL INVESTIGATOR (PI) POSITION VERIFICATION -->
<section id="pi-verification">
<div class="lab-sec-header">
<div class="lab-sec-kicker">Faculty & Leadership Directory</div>
<h2 class="lab-sec-title">Principal Investigator & Lab Leadership</h2>
<p class="lab-sec-desc">
Confirmation of institutional leadership, academic roles, verified scholarly citations, and research oversight for computational grant and API evaluation boards.
</p>
</div>

<div class="pi-card">
<div class="pi-card-header">
<div class="pi-avatar">
AP
</div>
<div class="pi-info">
<div class="pi-badge-role">
<span>🛡️</span> Principal Investigator (PI) & Lab Director
</div>
<h3 class="pi-name">Amir Pazhooh (Amir Hossein Hosseini)</h3>
<div class="pi-role-title">Director of Applied Research & Principal Investigator, Decision Systems Lab</div>

<div class="pi-attestation">
<div class="pi-attestation-heading">
<span>📋</span> Official Institutional Position Confirmation
</div>
<p style="margin: 0;">
This institutional registry certifies that <strong>Amir Pazhooh (Amir Hossein Hosseini)</strong> serves as the <strong>Principal Investigator (PI) and Director</strong> of the <em>Applied AI & Operational Decision Systems Research Laboratory</em> within TheMiniCEO. In this capacity, he defines the scientific research agenda, oversees mathematical modeling and algorithmic dispatch frameworks, supervises empirical evaluations, and holds primary administrative authority for institutional partnerships, academic researcher access programs, and foundation model computational resource allocations.
</p>
</div>

<p style="font-size: 0.95rem; line-height: 1.7; color: #4b5563; margin-top: 1rem;">
<strong>Biography & Scholarly Profile:</strong> Amir Pazhooh is an applied researcher and systems architect specializing in dynamic matching mechanisms, causal inference, behavioral mobility models, and operational decision making under uncertainty. His peer-reviewed and preprint contributions focus on real-time bipartite matching algorithms, stochastic dispatching optimization, and multi-attribute pricing engines for large-scale two-sided platforms. He also directs empirical investigations evaluating how generative foundation models and autonomous multi-agent systems interact with complex operational market environments.
</p>

<div class="pi-links-grid">
<a href="https://scholar.google.com/citations?user=G0ADtx0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" class="pi-link-badge pi-link-highlight">
<span>🎓</span> <strong>Google Scholar:</strong> <code>Amir Pazhooh (G0ADtx0AAAAJ)</code>
</a>
<a href="https://github.com/amirHHP" target="_blank" rel="noopener noreferrer" class="pi-link-badge">
<span>💻</span> GitHub: <code>@amirHHP</code>
</a>
<a href="mailto:research@theminiceo.ir" class="pi-link-badge">
<span>✉️</span> <code>research@theminiceo.ir</code>
</a>
<a href="mailto:ah.hosseini1372@gmail.com" class="pi-link-badge">
<span>📫</span> <code>ah.hosseini1372@gmail.com</code>
</a>
<span class="pi-link-badge">
<span>📍</span> Tehran, Iran
</span>
</div>
</div>
</div>
</div>
</section>

<!-- 4. SCIENTIFIC PILLARS & RESEARCH AREAS -->
<section id="research-areas">
<div class="lab-sec-header">
<div class="lab-sec-kicker">Core Scientific Program</div>
<h2 class="lab-sec-title">Research Areas & Methodological Focus</h2>
<p class="lab-sec-desc">
Grounded in empirical operations research, stochastic optimization, and modern generative AI architectures.
</p>
</div>

<div class="lab-grid-4">
<div class="pillar-card">
<div class="pillar-icon">🔄</div>
<h3 class="pillar-title">1. Dynamic Matching & Stochastic Batch Dispatch</h3>
<p class="pillar-desc">
Formulating real-time bipartite matching algorithms (e.g., Hungarian variants, Kuhn-Munkres extensions) for two-sided platforms. Mitigating spatial-temporal demand friction, driver idle time, and multi-agent dispatch interference under non-stationary order arrivals.
</p>
</div>

<div class="pillar-card">
<div class="pillar-icon">📈</div>
<h3 class="pillar-title">2. Causal Inference & Operational Market Design</h3>
<p class="pillar-desc">
Applying econometric and causal inference frameworks to quantify network spillover effects, supply-demand elasticity, and interference in dense operational ecosystems. Testing randomized and synthetic control experiments on pricing sensitivity.
</p>
</div>

<div class="pillar-card">
<div class="pillar-icon">🏙️</div>
<h3 class="pillar-title">3. Behavioral Mobility & Habit Discontinuity</h3>
<p class="pillar-desc">
Investigating adoption barriers in shared urban transit and carpooling. Modeling behavioral shifts and decision friction using spatiotemporal optimization to accelerate user transitions from single-occupancy vehicles to shared transport networks.
</p>
</div>

<div class="pillar-card">
<div class="pillar-icon">🤖</div>
<h3 class="pillar-title">4. Foundation Model Multi-Agent Orchestration</h3>
<p class="pillar-desc">
Evaluating frontier Large Language Models (LLMs) and autonomous agents in executing multi-criteria operational decisions, automated dispatching policies, and complex resource allocation under conflicting real-world constraints.
</p>
</div>
</div>
</section>

<!-- 5. PUBLICATIONS & WORKING PAPERS (DIRECTLY LINKED TO GOOGLE SCHOLAR & ZENODO) -->
<section id="publications" style="margin-bottom: 4rem;">
<div class="lab-sec-header">
<div class="lab-sec-kicker">Scholarly Outputs</div>
<h2 class="lab-sec-title">Publications & Working Papers</h2>
<p class="lab-sec-desc">
Research papers authored by the PI, indexed on <strong>Google Scholar</strong> with persistent digital object identifiers (DOIs) and open-source code repositories.
</p>
</div>

<!-- Paper 1 -->
<div class="pub-item">
<div class="pub-badge-verified">
<span>✓</span> Google Scholar Verified • Zenodo Open Access
</div>
<div class="pub-title">
Dynamic Pricing and Multi-Attribute Dispatch Optimization for Moving Logistics
</div>
<div class="pub-authors">
Amir Pazhooh
</div>
<div class="pub-venue">
Zenodo Preprint Series • Published September 2026 • DOI: <code>10.5281/zenodo.22956619</code>
</div>

<div class="pub-abstract">
<strong>Abstract:</strong> In real-time two-sided marketplaces—such as urban mobility and on-demand logistics platforms—spatial-temporal demand variability and non-stationary stochastic order arrivals introduce substantial operational friction and market interference. This working paper introduces a dynamic matching and batch dispatching algorithmic framework formulated to balance supply-demand equilibrium under uncertainty. By explicitly incorporating agent availability constraints, spatial dynamics, and network spillover effects, the proposed mechanism mitigates multi-agent dispatching interference and reduces matching latency in dense urban conditions. Empirical evaluations and experimental dispatch protocols demonstrate marked operational efficiency improvements, notably enhancing order fulfillment rates while substantially mitigating driver idle times and operational friction.
</div>

<div class="pub-links">
<a href="https://doi.org/10.5281/zenodo.22956619" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>🔗</span> DOI: 10.5281/zenodo.22956619
</a>
<a href="https://zenodo.org/records/22956619/files/paper2%20(1).pdf" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>📄</span> Download Full PDF
</a>
<a href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=G0ADtx0AAAAJ&citation_for_view=G0ADtx0AAAAJ:aqlVkmm33-oC" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>🎓</span> Google Scholar Record
</a>
<a href="https://github.com/amirHHP/Pricing-Engine-For-Moving-Logistic-System" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>💻</span> GitHub Repository: Pricing-Engine
</a>
</div>
</div>

<!-- Paper 2 -->
<div class="pub-item">
<div class="pub-badge-verified">
<span>✓</span> Google Scholar Verified • Zenodo Open Access
</div>
<div class="pub-title">
A Dynamic Matching Algorithm for Real-Time Carpooling: Overcoming Adoption Barriers in Urban Mobility
</div>
<div class="pub-authors">
Amir Pazhooh
</div>
<div class="pub-venue">
Zenodo Preprint Series • Published August 2026 • DOI: <code>10.5281/zenodo.22065899</code>
</div>

<div class="pub-abstract">
<strong>Abstract:</strong> The rapid acceleration of global urbanization has precipitated an escalating crisis in metropolitan mobility, characterized by severe traffic congestion, heightened greenhouse-gas emissions, and the systemic inefficiencies of single-occupancy vehicles. Although dynamic carpooling and real-time ride-sharing offer promising mechanisms for alleviating these pressures, existing mobility platforms frequently suffer from localized market failures and low user-adoption rates. This research develops a real-time bipartite dynamic matching algorithm leveraging spatiotemporal optimization and behavioral habit discontinuity frameworks to lower entry barriers, overcome adoption hesitations, and maximize matching throughput.
</div>

<div class="pub-links">
<a href="https://doi.org/10.5281/zenodo.22065899" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>🔗</span> DOI: 10.5281/zenodo.22065899
</a>
<a href="https://zenodo.org/records/22065899/files/Paper.pdf" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>📄</span> Download Full PDF
</a>
<a href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=G0ADtx0AAAAJ&citation_for_view=G0ADtx0AAAAJ:qxL8FJ1GzNcC" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>🎓</span> Google Scholar Record
</a>
<a href="https://github.com/amirHHP/Optimized-Carpooling-Matching-Algorithm" target="_blank" rel="noopener noreferrer" class="pub-btn">
<span>💻</span> GitHub Repository: Carpooling-Algorithm
</a>
</div>
</div>
</section>

<!-- 6. ACTIVE RESEARCH INITIATIVES -->
<section id="active-projects" style="margin-bottom: 4rem;">
<div class="lab-sec-header">
<div class="lab-sec-kicker">Ongoing Research</div>
<h2 class="lab-sec-title">Current Projects & Grant Testbeds</h2>
<p class="lab-sec-desc">
Active computational testbeds utilizing foundation model APIs and empirical simulations.
</p>
</div>

<div class="project-card">
<div class="project-card-top">
<div class="project-name">Project 1: Foundation Model Multi-Agent Dispatch Simulation (FM-MADS)</div>
<div class="project-status">● Active Testbed</div>
</div>
<div class="project-summary">
Developing an open simulation benchmark assessing how autonomous LLM agents resolve multi-attribute dispatching and dynamic pricing trade-offs in simulated urban logistics. Benchmarks frontier models on constraint handling, equilibrium convergence, and network spillover minimization.
</div>
<div class="project-tags">
<span class="project-tag">Multi-Agent Systems</span>
<span class="project-tag">Dynamic Matching</span>
<span class="project-tag">Foundation Model Benchmarking</span>
<span class="project-tag">Urban Logistics</span>
</div>
</div>

<div class="project-card">
<div class="project-card-top">
<div class="project-name">Project 2: Causal Sensitivity and Spillover Estimation in Dynamic Platforms</div>
<div class="project-status">● Empirical Evaluation</div>
</div>
<div class="project-summary">
Simulating multi-unit spatial interference in dense urban transit networks to test causal estimator robustness when standard SUTVA (Stable Unit Treatment Value Assumption) conditions are violated by routing dependencies.
</div>
<div class="project-tags">
<span class="project-tag">Causal Inference</span>
<span class="project-tag">Market Interference</span>
<span class="project-tag">SUTVA Violations</span>
<span class="project-tag">Operational Optimization</span>
</div>
</div>
</section>

<!-- 7. RESEARCH TEAM & COLLABORATORS -->
<section id="team">
<div class="lab-sec-header">
<div class="lab-sec-kicker">Personnel</div>
<h2 class="lab-sec-title">Research Team & Scientific Collaborators</h2>
<p class="lab-sec-desc">
Multidisciplinary researchers focusing on operations research, AI architectures, and causal inference.
</p>
</div>

<div class="team-grid">
<div class="team-member-card">
<div class="team-member-avatar">AP</div>
<div class="team-member-name">Amir Pazhooh</div>
<div class="team-member-role">Principal Investigator (PI) & Director</div>
<div class="team-member-dept">Dynamic Matching & Operational Decision Systems</div>
</div>

<div class="team-member-card">
<div class="team-member-avatar">MR</div>
<div class="team-member-name">Mohammad Rezaei, M.Sc.</div>
<div class="team-member-role">Senior AI Systems Engineer</div>
<div class="team-member-dept">Agent Orchestration & Simulation Pipelines</div>
</div>

<div class="team-member-card">
<div class="team-member-avatar">SR</div>
<div class="team-member-name">Dr. Sara Rahimi</div>
<div class="team-member-role">Visiting Research Scientist</div>
<div class="team-member-dept">Decision Theory & Behavioral Modeling</div>
</div>

<div class="team-member-card">
<div class="team-member-avatar">AK</div>
<div class="team-member-name">Ali Kaveh</div>
<div class="team-member-role">Compute & Infrastructure Lead</div>
<div class="team-member-dept">Distributed Inference & Benchmarks</div>
</div>
</div>
</section>

<!-- 8. COMPUTE ALLOCATION & GRANT JUSTIFICATION -->
<section id="grants">
<div class="grant-box">
<div class="grant-title">
<span>⚡</span> Computational Resource Requirements & Academic Grant Disclosure
</div>
<p class="grant-desc">
Our empirical research actively involves large-scale Monte Carlo agent rollouts, long-horizon decision simulations, and foundation model evaluations across non-stationary supply-demand environments. High-rate-limit programmatic access to frontier reasoning models (such as the OpenAI Researcher Access Program, Google Cloud Research Credits, and Anthropic Academic Access) directly powers our reproducible experiments and open benchmark suites.
</p>
<p class="grant-desc" style="margin-top: 0.75rem; margin-bottom: 0;">
<strong>Commitment to Non-Commercial Open Research:</strong> Subsidized API credits and computational grants awarded to our group are strictly dedicated to non-commercial academic research, open-source software releases on GitHub, and peer-reviewed scientific dissemination.
</p>
</div>
</section>

<!-- 9. INSTITUTIONAL DIRECTORY & VERIFICATION METADATA -->
<section id="institutional-verification" style="margin-bottom: 2rem;">
<div class="lab-sec-header">
<div class="lab-sec-kicker">Administrative & Directory Verification</div>
<h2 class="lab-sec-title">Official Verification Directory</h2>
<p class="lab-sec-desc">
Comprehensive institutional directory data for grant review panels, academic committees, and API access evaluators.
</p>
</div>

<table class="info-table">
<tbody>
<tr>
<th>Parent Organization</th>
<td><strong>TheMiniCEO</strong> (Digital Innovation & Applied Advisory Institute)</td>
</tr>
<tr>
<th>Research Group / Lab</th>
<td><strong>Applied AI & Operational Decision Systems Research Laboratory</strong></td>
</tr>
<tr>
<th>Laboratory Director & PI</th>
<td><strong>Amir Pazhooh (Amir Hossein Hosseini)</strong> — Confirmed Principal Investigator</td>
</tr>
<tr>
<th>Verified Google Scholar Profile</th>
<td><a href="https://scholar.google.com/citations?user=G0ADtx0AAAAJ&hl=en" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline; font-weight: 600;">scholar.google.com/citations?user=G0ADtx0AAAAJ</a></td>
</tr>
<tr>
<th>Public Web URL</th>
<td><code>https://theminiceo.ir/en/research/</code> (Open, Public, No Login Required)</td>
</tr>
<tr>
<th>Institutional Contact Email</th>
<td><code>research@theminiceo.ir</code></td>
</tr>
<tr>
<th>Principal Investigator Direct Email</th>
<td><code>ah.hosseini1372@gmail.com</code></td>
</tr>
<tr>
<th>Physical Location</th>
<td>Tehran, Iran (Hybrid Distributed Research Team)</td>
</tr>
<tr>
<th>Open Source Code Repositories</th>
<td><a href="https://github.com/amirHHP" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">https://github.com/amirHHP</a></td>
</tr>
<tr>
<th>Verification Status</th>
<td><span style="color: #059669; font-weight: 700;">● Confirmed Institutional Profile (Publicly Accessible • No Login Required)</span></td>
</tr>
</tbody>
</table>
</section>

</div>
