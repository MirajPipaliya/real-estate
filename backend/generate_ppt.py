from pptx import Presentation
from pptx.util import Inches, Pt
import os

def create_presentation():
    prs = Presentation()

    title_slide_layout = prs.slide_layouts[0]
    bullet_slide_layout = prs.slide_layouts[1]
    title_only_layout = prs.slide_layouts[5]

    def add_bullet(content, text, level=0):
        p = content.add_paragraph()
        p.text = text
        p.level = level
        p.font.size = Pt(16)

    # PAGE 0: Title
    slide = prs.slides.add_slide(title_slide_layout)
    title = slide.shapes.title
    title.text = "Gravity Real Estate Project"
    slide.placeholders[1].text = "System Analysis & Documentation"

    # No. 1. Introduction (Page No. 1)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 1. Introduction (Page No. 1)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Introduction to Gravity Real Estate Platform:")
    add_bullet(content, "A comprehensive portal facilitating direct connection between Agents and Buyers.", 1)
    add_bullet(content, "Built utilizing RESTful principles targeting minimal latency rendering.", 1)

    # No. 2. About Project (Page No. 4)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 2. About Project (Page No. 4)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Primary Objectives:")
    add_bullet(content, "Deploying a highly responsive interactive Map for Property Discovery.", 1)
    add_bullet(content, "Secure handling of users with strict Admin dashboard controls and data verification.", 1)

    # No. 3. Existing System (Page No. 4)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 3. Existing System (Page No. 4)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Limitations in current market applications:")
    add_bullet(content, "Slow loading legacy systems lacking asynchronous optimizations.", 1)
    add_bullet(content, "Poor visual hierarchies hindering Buyer experiences.", 1)
    add_bullet(content, "Lack of strong Role-Based separation for Real Estate Administrators.", 1)

    # No. 4. Proposed System (Page No. 5)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 4. Proposed System (Page No. 5)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Structural Implementation:")
    add_bullet(content, "Centralized FastAPI backend capable of multi-threaded data fetching via Uvicorn.", 1)
    add_bullet(content, "Interactive mapping components powered by Leaflet.js strictly localized to region.", 1)

    # No. 5. Requirement Analysis (Page No. 5)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 5. Requirement Analysis (Page No. 5)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Project scope heavily demanded responsive load times while maintaining high resolution UI artifacts (Glassmorphism layout). Requires specific runtime architectures to execute seamlessly.", 0)

    # Sr.No. 5.1 Hardware Requirements (Page No. 5)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "Sr.No. 5.1 Hardware Requirements (Page No. 5)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Expected Constraints:")
    add_bullet(content, "Network: BroadBand connectivity for immediate JSON parsing.", 1)
    add_bullet(content, "RAM: 4 Gigabytes or above for Client Browsers reading Virtual DOMs.", 1)
    add_bullet(content, "Server: Quad Core logic processor.", 1)

    # Sr.No. 5.2 Software Requirements (Page No. 6)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "Sr.No. 5.2 Software Requirements (Page No. 6)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Frontend Components:")
    add_bullet(content, "React 18 & Vite.", 1)
    add_bullet(content, "Tailwind CSS & Lucide React Icons.", 1)
    add_bullet(content, "Backend Environment:")
    add_bullet(content, "Python Version ~3.12+", 1)
    add_bullet(content, "FastAPI & Bcrypt Libraries.", 1)
    add_bullet(content, "MongoDB (Database).", 1)

    # No. 6. Data Dictionary (Page No. 11)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 6. Data Dictionary (Page No. 11)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "MongoDB Collections:")
    add_bullet(content, "Users Schema: _id (BSON), email (String), role (Enum), is_active (Bool).", 1)
    add_bullet(content, "Properties Schema: _id (BSON), title (String), price (Int), images (Array).", 1)

    # No. 7. Entity Relationship Diagram (Page No. 13)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 7. Entity Relationship Diagram (Page No. 13)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "ER Layout:")
    add_bullet(content, "Users <--- 1:N ---> Properties", 1)
    add_bullet(content, "Every agent user links to multiple property postings natively via DB reference keys.", 1)

    # No. 8. UML Diagram (Page No. 13)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 8. UML Diagram (Page No. 13)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "UML Modeling Classes:")
    add_bullet(content, "Class: UserBase -> extends to UserInDB -> extends to UserOut", 1)
    add_bullet(content, "Methods: Register(), Login(), get_password_hash()", 1)

    # Sr.No. 8.1 Use Case diagram (Page No. 17)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "Sr.No. 8.1 Use Case diagram (Page No. 17)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Actor: Generic User")
    add_bullet(content, "-> Searches properties, contacts agent.", 1)
    add_bullet(content, "Actor: Application Admin")
    add_bullet(content, "-> Accesses Dashboard, Revokes access, Monitors analytics.", 1)

    # Sr.No. 8.2 Activity Diagram (Page No. 21)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "Sr.No. 8.2 Activity Diagram (Page No. 21)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Auth Activity Path:")
    add_bullet(content, "Input Login -> Validated via Bcrypt -> JWT Issued -> Stored in LocalStorage -> State triggers Dashboard Unlocking.", 1)

    # Sr.No. 8.3 Flow Chart (Page No. 22)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "Sr.No. 8.3 Flow Chart (Page No. 22)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Execution Trace:")
    add_bullet(content, "Start -> Mount React -> Fetch properties via Axios -> Render Virtual Map -> Await User Action -> Terminate.", 1)

    # No. 9. System Development (Page No. 22)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 9. System Development (Page No. 22)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Lifecycle Operations:")
    add_bullet(content, "Constructed iteratively. Began styling tokens (Earth/Cognac mapping), progressed to UI Components (Navbar/Dashboard), followed strictly by Backend bindings and DB seeding.", 1)

    # No. 10. Screen Shots of Input/ Output Forms (Page No. 32)
    img_path = r"C:\Users\miraj\.gemini\antigravity\brain\5a1fdbc4-1376-4c7b-ae07-3f87249db5e5\home_page_initial_1775527864670.png"
    if os.path.exists(img_path):
        slide = prs.slides.add_slide(title_only_layout)
        slide.shapes.title.text = "No. 10. Screen Shots of Input/ Output Forms (Page No. 32)"
        slide.shapes.title.text_frame.paragraphs[0].font.size = Pt(24)
        slide.shapes.add_picture(img_path, Inches(0.5), Inches(1.5), width=Inches(9))
    else:
        slide = prs.slides.add_slide(bullet_slide_layout)
        slide.shapes.title.text = "No. 10. Screen Shots of Input/ Output Forms (Page No. 32)"
        slide.placeholders[1].text_frame.text = "[Images to be attached natively]"

    # No. 11. Implementation (Page No. 32)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 11. Implementation (Page No. 32)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "Deployment Phase:")
    add_bullet(content, "Implemented using Node Environment triggers. Live LocalHost execution bound over Dockerized dependencies minimizing configuration latency.", 1)

    # No. 12. Bibliography (Page No. 32)
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = "No. 12. Bibliography (Page No. 32)"
    content = slide.placeholders[1].text_frame
    add_bullet(content, "[1] FastAPI Documentation - fastapi.tiangolo.com")
    add_bullet(content, "[2] React Vite Integration - vitejs.dev")
    add_bullet(content, "[3] PyMongo & Motor Docs - motor.readthedocs.io")

    prs.save("Final_Gravity_Project_Presentation.pptx")
    print("Final formatted PPTX generated successfully!")

if __name__ == '__main__':
    create_presentation()
