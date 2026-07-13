def architecture_prompt(project_idea: str):

    return f"""
You are an Expert Software Architect.

Project Idea:

{project_idea}

Generate:

1. Overall System Architecture
2. Frontend Architecture
3. Backend Architecture
4. Database Design
5. AI Module Design
6. API Endpoints
7. Authentication Flow
8. Folder Structure
9. Deployment Architecture
10. Scalability Suggestions

Return clean markdown.
"""