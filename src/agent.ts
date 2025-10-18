import { QA, AgentResponse } from './types';
import { THOUGHTFUL_AI_QA, FALLBACK_RESPONSES } from './data';

export class ThoughtfulAIAgent {
  private qaData: QA[];

  constructor() {
    this.qaData = THOUGHTFUL_AI_QA;
  }

  /**
   * Process user input and return appropriate response
   */
  public processQuery(userInput: string): AgentResponse {
    try {
      // Normalize input for better matching
      const normalizedInput = this.normalizeInput(userInput);
      
      // Try to find exact or similar match
      const match = this.findBestMatch(normalizedInput);
      
      if (match) {
        return {
          answer: match.answer,
          source: 'hardcoded',
          confidence: match.confidence
        };
      }

      // Fallback response
      return this.getFallbackResponse();
    } catch (error) {
      console.error('Error processing query:', error);
      return {
        answer: "I apologize, but I encountered an error processing your request. Please try again.",
        source: 'fallback',
        confidence: 0
      };
    }
  }

  /**
   * Normalize user input for better matching
   */
  private normalizeInput(input: string): string {
    return input
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .replace(/\s+/g, ' '); // Normalize whitespace
  }

  /**
   * Find the best matching question from the dataset
   */
  private findBestMatch(normalizedInput: string): { answer: string; confidence: number } | null {
    let bestMatch: { answer: string; confidence: number } | null = null;
    let highestScore = 0;

    for (const qa of this.qaData) {
      const normalizedQuestion = this.normalizeInput(qa.question);
      const score = this.calculateSimilarity(normalizedInput, normalizedQuestion);
      
      if (score > highestScore && score > 0.3) { // Minimum threshold
        highestScore = score;
        bestMatch = { answer: qa.answer, confidence: score };
      }
    }

    return bestMatch;
  }

  /**
   * Calculate similarity between two strings using keyword matching
   */
  private calculateSimilarity(input: string, question: string): number {
    const inputWords = input.split(' ');
    const questionWords = question.split(' ');
    
    let matches = 0;
    let totalWords = Math.max(inputWords.length, questionWords.length);

    // Check for exact word matches
    for (const inputWord of inputWords) {
      if (questionWords.includes(inputWord) && inputWord.length > 2) {
        matches++;
      }
    }

    // Check for partial matches (for acronyms and key terms)
    const keyTerms = ['eva', 'cam', 'phil', 'eligibility', 'claims', 'payment', 'agent', 'agents'];
    for (const term of keyTerms) {
      if (input.includes(term) && question.includes(term)) {
        matches += 0.5;
      }
    }

    return matches / totalWords;
  }

  /**
   * Get a random fallback response
   */
  private getFallbackResponse(): AgentResponse {
    const randomIndex = Math.floor(Math.random() * FALLBACK_RESPONSES.length);
    return {
      answer: FALLBACK_RESPONSES[randomIndex],
      source: 'fallback',
      confidence: 0.1
    };
  }

  /**
   * Get all available questions for help
   */
  public getAvailableQuestions(): string[] {
    return this.qaData.map(qa => qa.question);
  }
}
