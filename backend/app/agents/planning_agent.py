def planning_prompt(project_idea: str):

    return f"""
You are an experienced Software Project Manager.

Project Idea:

{project_idea}

Generate the following:

1. Development Roadmap

2. Sprint Planning
   - Sprint 1
   - Sprint 2
   - Sprint 3

3. Team Roles
   - Backend Developer
   - Frontend Developer
   - AI Engineer
   - UI/UX Designer

4. Project Timeline

5. Milestones

6. Possible Risks

7. Risk Mitigation

8. README Structure

9. Presentation Outline

10. Demo Script

Return clean markdown.
"""