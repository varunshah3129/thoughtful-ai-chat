import { QA } from './types';

export const THOUGHTFUL_AI_QA: QA[] = [
  {
    question: "What does the eligibility verification agent (EVA) do?",
    answer: "EVA automates the process of verifying a patient's eligibility and benefits information in real-time, eliminating manual data entry errors and reducing claim rejections."
  },
  {
    question: "What does the claims processing agent (CAM) do?",
    answer: "CAM streamlines the submission and management of claims, improving accuracy, reducing manual intervention, and accelerating reimbursements."
  },
  {
    question: "How does the payment posting agent (PHIL) work?",
    answer: "PHIL automates the posting of payments to patient accounts, ensuring fast, accurate reconciliation of payments and reducing administrative burden."
  },
  {
    question: "Tell me about Thoughtful AI's Agents.",
    answer: "Thoughtful AI provides a suite of AI-powered automation agents designed to streamline healthcare processes. These include Eligibility Verification (EVA), Claims Processing (CAM), and Payment Posting (PHIL), among others."
  },
  {
    question: "What are the benefits of using Thoughtful AI's agents?",
    answer: "Using Thoughtful AI's Agents can significantly reduce administrative costs, improve operational efficiency, and reduce errors in critical processes like claims management and payment posting."
  }
];

export const FALLBACK_RESPONSES = [
  "I'm a specialized AI agent for Thoughtful AI. I can help you with questions about our AI agents like EVA, CAM, and PHIL. Could you please ask me something specific about Thoughtful AI's services?",
  "I'm here to help with questions about Thoughtful AI's automation agents. Please ask me about EVA (eligibility verification), CAM (claims processing), or PHIL (payment posting).",
  "I specialize in answering questions about Thoughtful AI's healthcare automation solutions. What would you like to know about our agents?",
  "I can provide information about Thoughtful AI's AI-powered agents for healthcare processes. Please ask me about our specific services."
];
