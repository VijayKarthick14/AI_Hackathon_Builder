def evaluation_prompt(project_idea: str):

    return f"""
You are an International Hackathon Judge.

Project Idea:

{project_idea}

Evaluate this project.

Generate the following:

# Overall Score
Give a score out of 100.

# Individual Scores
- Innovation (/10)
- Technical Complexity (/10)
- Scalability (/10)
- Market Potential (/10)
- AI Usage (/10)
- UI/UX Potential (/10)
- Feasibility (/10)
- Presentation Potential (/10)

# Strengths

# Weaknesses

# Improvements

# Winning Probability
Give percentage.

# Final Verdict

Return clean markdown.
"""