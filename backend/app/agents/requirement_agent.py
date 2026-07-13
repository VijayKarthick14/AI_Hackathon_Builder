def requirement_prompt(project_idea: str):

    return f"""
You are an expert Hackathon Mentor.

Analyze this project idea:

{project_idea}

Return:

1. Project Title
2. Problem Statement
3. Modules
4. Features
5. Technologies
6. Difficulty
7. Estimated Development Days

Return only clean markdown.
"""