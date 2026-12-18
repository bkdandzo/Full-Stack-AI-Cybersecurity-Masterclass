# Cybersecurity roadmap

Start with the [current checkpoint](current-checkpoint.md) and [progress tracker](progress-tracker.md). Use the [skills matrix](skills-matrix.md) to review readiness for suitable roles. The curriculum can evolve as skills and industry needs change.

| Phase | Modules | Focus |
| --- | --- | --- |
| [1 · Absolute Beginner](../01-Phase-1-Absolute-Beginner) | M01–M12 | Systems, networks, scripting, identity and monitoring |
| [2 · Intermediate](../02-Phase-2-Intermediate) | M13–M26 | Security operations, investigations, automation and governance |
| [3 · Advanced](../03-Phase-3-Advanced-Expert) | M27–M38 | Engineering, detection, AI security and architecture |

## AI for Cybersecurity

This suggested route uses existing modules. Follow the main curriculum from your current checkpoint. When you reach each phase, use the activities below to connect [AI Engineering](../../ai-engineering/README.md#learning-roadmap) with defensive security. The activities carry no new assessment numbers or completion credit.

### Phase 1 — Read the evidence

Use [M06](../01-Phase-1-Absolute-Beginner/M06-Python-for-Cybersecurity) for Python and [M11](../01-Phase-1-Absolute-Beginner/M11-Security-Monitoring-Fundamentals) for logging and alerts. In [M12](../01-Phase-1-Absolute-Beginner/M12-Cloud-and-AI-Security-Fundamentals), study [AI in cybersecurity](../01-Phase-1-Absolute-Beginner/M12-Cloud-and-AI-Security-Fundamentals/T05-AI-in-Cybersecurity) and [responsible AI use](../01-Phase-1-Absolute-Beginner/M12-Cloud-and-AI-Security-Fundamentals/T06-Responsible-AI-Usage). For [P04](../04-Professional-Portfolio/01-Foundation-Projects/P04-Python-Security-Log-Analyzer) (Python Security Log Analyzer), use synthetic logs and record which events a simple rule flags. Keep those results for comparison in Phase 2.

### Phase 2 — Check AI-assisted findings

Use [M14](../02-Phase-2-Intermediate/M14-SIEM-and-Log-Analysis) for log analysis and [M24](../02-Phase-2-Intermediate/M24-Security-Automation) for [automated log analysis](../02-Phase-2-Intermediate/M24-Security-Automation/T04-Automated-Log-Analysis) and [AI-assisted investigations](../02-Phase-2-Intermediate/M24-Security-Automation/T06-AI-Assisted-Investigations). Compare the same labeled examples with the Phase 1 rule and an AI-assisted review. Record false alarms, missed events and the evidence behind each correction.

- Connect [P07](../04-Professional-Portfolio/02-Intermediate-Projects/P07-Phishing-Email-Investigation) (Phishing Email Investigation) to [AI Phishing Detection](../07-Cross-Masterclass-Projects/02-AI-Engineering-and-Cybersecurity/AI-Phishing-Detection) using synthetic messages.
- Connect [P16](../04-Professional-Portfolio/02-Intermediate-Projects/P16-Security-Automation-Toolkit) (Security Automation Toolkit) to [Intelligent Log Analysis](../07-Cross-Masterclass-Projects/02-AI-Engineering-and-Cybersecurity/Intelligent-Log-Analysis) using the comparison results.

### Phase 3 — Evaluate the system

Use [M28](../03-Phase-3-Advanced-Expert/M28-Detection-Engineering) for detection testing and [M36](../03-Phase-3-Advanced-Expert/M36-AI-and-LLM-Security) for AI and LLM security. Work in the [AI Security Labs](../08-Security-Lab-Environment/11-AI-Security-Labs) with authorized, non-sensitive test data.

- Use [AI Threat Detection](../07-Cross-Masterclass-Projects/02-AI-Engineering-and-Cybersecurity/AI-Threat-Detection) to test whether detection quality holds on unseen examples.
- Use [AI Security Evaluation](../07-Cross-Masterclass-Projects/02-AI-Engineering-and-Cybersecurity/AI-Security-Evaluation) to check how the system handles untrusted input and protects data.
- Use [Security Agents](../07-Cross-Masterclass-Projects/02-AI-Engineering-and-Cybersecurity/Security-Agents) to verify that a person must approve actions that change systems or data.

Summarize the results, limitations and human review process in [P23](../04-Professional-Portfolio/03-Advanced-Projects/P23-AI-Assisted-Security-Platform) (AI-Assisted Security Platform). Link to the original work in each project folder to avoid copying it.

### Evidence for the AI for Cybersecurity pathway

Keep these planned activities within M01–M38. Use synthetic data in an authorized lab and link to evidence in the existing project folders.

| Phase | Existing work | Evidence to collect |
| --- | --- | --- |
| 1 | M06, M11, M12 and P04 | Save a labeled sample of log events, the rule used and its expected and actual alerts. |
| 2 | M14, M24, P07 and P16 | Compare the rule and AI review on the same log events. Count false alarms and missed events separately. Keep the phishing message results separate from the log results. |
| 3 | M28, M36 and P23 | Repeat the comparison on unseen examples. Record failures, limitations and decisions that required human review. |

For [P24 · LLM Security Assessment](../04-Professional-Portfolio/03-Advanced-Projects/P24-LLM-Security-Assessment), use M36 topics T04–T06 and T08 to check data protection, retrieval permissions and agent approvals. Record the expected behavior, observed behavior and supporting evidence for each check. Link the findings to P23 where relevant.

## Portfolio and progress records

Keep the [professional portfolio](../04-Professional-Portfolio) identifiers P01–P25 and C01–C03. The five [joint AI projects](../07-Cross-Masterclass-Projects/02-AI-Engineering-and-Cybersecurity) remain planned. Record assessment outcomes only when supported by learner submissions or tutor feedback.

Codex reviewed the folder mapping on 2026-12-18 against the local curriculum and project records.
