# AI Engineering Master Class

## Overview

This track documents my journey from foundational artificial intelligence concepts to advanced AI engineering and production-ready system development.

My objective is to develop practical engineering skills, solve real-world business problems and build reliable, secure and scalable AI applications.

## Learning Roadmap

Resume at [Measuring Similarity, Assessment 11B](#current-learning-progress). The 20 topics below describe the curriculum. Only the six Phase 1 modules have assigned numbers.

### Phase 1 — Absolute Beginner

| Module | Roadmap topic | Existing folder |
| --- | --- | --- |
| 01 | Artificial intelligence fundamentals | [module-01-introduction-to-ai](01-phase-1-absolute-beginner/module-01-introduction-to-ai) |
| 02 | Python programming | [module-02-python-programming](01-phase-1-absolute-beginner/module-02-python-programming) |
| 03 | Mathematics and statistics for AI | [module-03-mathematics-for-ai](01-phase-1-absolute-beginner/module-03-mathematics-for-ai) |
| 04 | Data engineering foundations | [module-04-data-engineering-foundations](01-phase-1-absolute-beginner/module-04-data-engineering-foundations) |
| 05 | Machine learning fundamentals | [module-05-machine-learning-fundamentals](01-phase-1-absolute-beginner/module-05-machine-learning-fundamentals) |
| 06 | Model development and evaluation | [module-06-building-first-ml-models](01-phase-1-absolute-beginner/module-06-building-first-ml-models) |

Module 03 includes statistics within the mathematics topic. Module 06 connects building a first model with evaluating its results. Modules 02–06 currently contain placeholders. The two later phases remain planned, with seven topics each.

### Phase 2 — Intermediate

- Applied machine learning
- Deep learning
- Computer vision
- Natural language processing
- Transformers and large language models
- Retrieval-augmented generation
- AI application development

### Phase 3 — Advanced

- Advanced LLM engineering
- Agentic AI systems
- MLOps and LLMOps
- AI security and governance
- Cloud infrastructure
- Scalable AI system design
- Enterprise AI projects

For defensive applications of these skills, see the [AI for Cybersecurity pathway](../cybersecurity/00-Masterclass-Management/masterclass-roadmap.md#ai-for-cybersecurity). Use the linked project folders for joint work.

### Suggested practice across the 20 topics

These activities expand the existing topics. They are planned practice and carry no assessment credit.

#### Phase 1 — Build and check a first model

- **01 · AI fundamentals** — Explain when a rule is enough and when learning from examples could help.
- **02 · Python** — Write small functions for synthetic customer records and test missing or invalid inputs.
- **03 · Mathematics and statistics** — Compare distributions and explain how units affect distance measurements.
- **04 · Data engineering** — Define a schema, check for duplicates and document how missing values are handled.
- **05 · Machine learning** — Compare classification and clustering. Identify what evidence would make each result useful.
- **06 · Model development and evaluation** — Compare a first model with a simple baseline on held-out data and explain its errors.

#### Phase 2 — Turn models into applications

- **Applied machine learning** — For Customer Segmentation, check whether groups remain stable when the sample changes.
- **Deep learning** — Compare training and validation results to spot overfitting.
- **Computer vision** — Review misclassified images by class and lighting condition.
- **Natural language processing** — Build a text classifier and inspect errors on ambiguous messages.
- **Transformers and large language models** — Compare answers on a fixed set of questions and record unsupported claims.
- **Retrieval-augmented generation** — Check whether retrieved passages support each answer and test questions with no supporting source.
- **AI application development** — Expose a model through an API and test input validation, timeouts and error responses.

#### Phase 3 — Operate and review AI systems

- **Advanced LLM engineering** — Compare answer quality, response time and estimated cost on the same examples.
- **Agentic AI systems** — Limit tool permissions and test that changes require human approval.
- **MLOps and LLMOps** — Version data, models and prompts. Rehearse a rollback after a failed evaluation.
- **AI security and governance** — Document data access, privacy risks and who reviews failures.
- **Cloud infrastructure** — Plan a deployment with restricted access, monitoring and a spending limit.
- **Scalable AI system design** — Test a local service under increasing load and identify its first bottleneck.
- **Enterprise AI projects** — Document the business goal, acceptance criteria, evaluation results and remaining risks.

## Learning Methodology

My training follows an accelerated mastery-through-building approach combining:

- Conceptual understanding
- Practical implementation
- Independent problem-solving
- Debugging and automated testing
- Real-world portfolio projects
- Technical interview preparation
- Continuous industry-aligned learning

## Portfolio Projects

| Project                             | Status      |
| ----------------------------------- | ----------- |
| [Mobile Money Fraud Detection System](04-portfolio-projects/project-01-mobile-money-fraud-detection) | Planned |
| [Business Automation Toolkit](04-portfolio-projects/project-02-business-automation-toolkit) | Planned |
| [Customer Segmentation System](04-portfolio-projects/project-03-customer-segmentation) | In progress |

The Customer Segmentation status reflects the learning record. As of 2026-12-18, all three project folders contain only placeholders.

## Technologies

The planned technology stack includes Python, SQL, Git, NumPy, Pandas, Scikit-learn, PyTorch, FastAPI, Docker, cloud platforms and modern AI engineering frameworks.

## Current Learning Progress

Last updated 2026-12-18 (Codex verified the Git history).

- **Learning position.** Phase 1 (Absolute Beginner), Module 01 (Introduction to Artificial Intelligence), Lesson 1.1 (What Is Artificial Intelligence?), Topic 7 (Types of Machine Learning), Subtopic 7.2 (Unsupervised Learning).
- **Completed assessment.** Concept 7.2.1, Fundamental Understanding. Assessment 11A passed with **15/15 (100%)**. The result comes from the previous ChatGPT learning conversation on December 11, 2026, as reported in the reconciliation. The local [11A assessment file](01-phase-1-absolute-beginner/module-01-introduction-to-ai/lesson-01-01-what-is-ai/topic-07-types-of-machine-learning/07-02-unsupervised-learning/07-02-01-fundamental-understanding/assessment-11a.md) is empty.
- **Competency evidence.** The 11A result records conceptual understanding of unsupervised learning. Local notes describe learning from unlabeled data, customer segmentation, and the need to validate discovered patterns. Commit `2406791` includes the Concept 7.2.1 notes. [Concept 7.2.1 notes](01-phase-1-absolute-beginner/module-01-introduction-to-ai/lesson-01-01-what-is-ai/topic-07-types-of-machine-learning/07-02-unsupervised-learning/07-02-01-fundamental-understanding/notes.md)
- **Current concept and next action.** Concept 7.2.2, Measuring Similarity. Assessment 11B is awaiting independent submission. Use the original exercise with A = 120, B = 135, C = 45 and D = 110. Independently calculate the requested distances, use Python’s `abs()`, and explain the limitations of single-feature similarity.
- **Outstanding evidence.** Distance calculation and interpretation are awaiting assessment. The local [similarity exercise](01-phase-1-absolute-beginner/module-01-introduction-to-ai/lesson-01-01-what-is-ai/topic-07-types-of-machine-learning/07-02-unsupervised-learning/07-02-02-how-unsupervised-learning-works/01-measuring-similarity.py) and [11B submission file](01-phase-1-absolute-beginner/module-01-introduction-to-ai/lesson-01-01-what-is-ai/topic-07-types-of-machine-learning/07-02-unsupervised-learning/07-02-02-how-unsupervised-learning-works/assessment-11b.py) are empty.

## Professional Objectives

I aim to develop the technical and problem-solving skills required to work as an AI engineer, build intelligent applications and deliver practical AI solutions to businesses.

## Track Purpose

This track serves as a record of my learning progress, practical implementations, independent assessments and professional portfolio development.

It will evolve continuously as I develop new engineering competencies.
