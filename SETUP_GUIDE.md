# Quick Setup Guide

## For Reviewers

This is a simple 3-step process to get the application running:

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Application
```bash
npm start
```

### Step 3: Open in Browser
The app will automatically open at `http://localhost:3000`

## Testing the Agent

Try these questions to see the hardcoded responses:

1. **"What does EVA do?"**
   - Should return information about the Eligibility Verification Agent

2. **"Tell me about CAM"**
   - Should return information about the Claims Processing Agent

3. **"How does PHIL work?"**
   - Should return information about the Payment Posting Agent

4. **"What are the benefits?"**
   - Should return general benefits of Thoughtful AI's agents

5. **"Hello"** (or any random question)
   - Should return a fallback response

## What to Look For

- Clean, professional chat interface
- Typing indicators when agent is "thinking"
- Source labels showing whether response is from knowledge base or fallback
- Smooth user experience with proper error handling

## Tech Highlights

- React 19 with TypeScript
- Custom similarity matching algorithm
- Professional chat UI library (@chatscope)
- Clean, maintainable code structure

---

**Total setup time: ~2 minutes**
