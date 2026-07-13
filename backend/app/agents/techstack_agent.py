def techstack_prompt(project_idea: str):

    return f"""
You are a Senior Software Architect.

Project Idea:

{project_idea}

Recommend the best technology stack.

Generate:

1. Frontend Technology
2. Backend Technology
3. Database
4. AI/ML Libraries
5. Authentication
6. Cloud Platform
7. Storage
8. APIs to Integrate
9. Development Tools
10. Why these technologies are suitable

Return clean markdown.
"""