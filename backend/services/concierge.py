import os
import google.generativeai as genai
from crewai import Agent, Task, Crew, Process


async def process_message(user_id: str, message: str, history: list):
    """
    Main concierge entry point.
    Routes to:
    - ADK Agent (Deterministic flow, Q&A)
    - CrewAI Swarm (Creative project generation)
    """
    message_lower = message.lower()

    # Simple keyword routing for POC
    if (
        "project" in message_lower
        or "create" in message_lower
        or "swarm" in message_lower
    ):
        return await run_crew_swarm(user_id, message)
    else:
        return await run_adk_concierge(user_id, message, history)


async def run_adk_concierge(user_id, message, history):
    # Setup ADK/Gemini Agent
    try:
        api_key = os.getenv("GOOGLE_API_KEY")
        if not api_key:
            return "Error: GOOGLE_API_KEY environment variable not set. Please set it in backend/.env"

        genai.configure(api_key=api_key)

        # Using Gemini directly for now as "ADK Agent" wrapper
        # This acts as the deterministic agent (e.g. following strict rules)
        model = genai.GenerativeModel("gemini-pro")

        # Convert history to Gemini format if needed, but for now just send message
        # Proper chat history handling would be implemented here

        prompt = f"""
        You are an AI Career Concierge for an AI Engineer Mastery Program.
        Your goal is to guide the user through a 2-year curriculum mastering ADK and CrewAI.
        Be helpful, concise, and technical.

        User Request: {message}
        """

        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"Concierge Agent Error: {str(e)}"


async def run_crew_swarm(user_id, message):
    # Setup CrewAI Swarm
    try:
        openai_key = os.getenv("OPENAI_API_KEY")
        if not openai_key:
            # Fallback message if OpenAI key is missing
            return "To generate a custom project swarm, please provide an OPENAI_API_KEY in the backend .env file. Meanwhile, I can help answer questions using Gemini."

        # Define Agents
        strategist = Agent(
            role="AI Strategist",
            goal="Plan a robust AI project based on the user request",
            backstory="You are a senior AI architect with years of experience in enterprise systems.",
            verbose=True,
            allow_delegation=False,
        )

        developer = Agent(
            role="Senior Developer",
            goal="Implement the technical details of the project",
            backstory="You are a coding expert specializing in Python and AI frameworks.",
            verbose=True,
            allow_delegation=False,
        )

        # Define Tasks
        task1 = Task(
            description=f"Analyze the user request: '{message}'. Create a high-level project plan focusing on ADK and CrewAI integration.",
            agent=strategist,
            expected_output="A structured project plan with phases.",
        )

        task2 = Task(
            description="Based on the plan, outline the technical stack (Python, ADK, CrewAI) and key implementation steps.",
            agent=developer,
            expected_output="A technical specification document with code snippets where relevant.",
        )

        # Create Crew
        crew = Crew(
            agents=[strategist, developer],
            tasks=[task1, task2],
            verbose=True,
            process=Process.sequential,
        )

        result = crew.kickoff()
        return str(result)
    except Exception as e:
        return f"CrewAI Swarm Error: {str(e)}"
