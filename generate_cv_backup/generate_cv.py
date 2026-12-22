
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    HRFlowable,
    KeepTogether,
)

# --------------------------------------------------
# OUTPUT
# --------------------------------------------------

PROJECT_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = PROJECT_DIR / "public"
PUBLIC_DIR.mkdir(exist_ok=True)

OUTPUT_FILE = PUBLIC_DIR / "Harold-Resume.pdf"

# --------------------------------------------------
# PERSONAL INFORMATION
# Replace placeholders with your actual details.
# --------------------------------------------------

FULL_NAME = "OSAGIEDE HAROLD EWERE"
PROFESSIONAL_TITLE = (
    "AI EVALUATION | SOFTWARE DEVELOPMENT | "
    "PRODUCT & ANALYTICAL OPERATIONS"
)

EMAIL = "your-email@example.com"
PHONE = "+234 XXX XXX XXXX"
LOCATION = "Nigeria"
LINKEDIN = "linkedin.com/in/your-profile"
GITHUB = "github.com/HaroldAll"

# --------------------------------------------------
# DESIGN
# --------------------------------------------------

NAVY = colors.HexColor("#101827")
BLUE = colors.HexColor("#2563EB")
DARK = colors.HexColor("#202938")
GREY = colors.HexColor("#64748B")
LIGHT_GREY = colors.HexColor("#CBD5E1")

document = SimpleDocTemplate(
    str(OUTPUT_FILE),
    pagesize=A4,
    rightMargin=18 * mm,
    leftMargin=18 * mm,
    topMargin=15 * mm,
    bottomMargin=15 * mm,
    title="Harold Ewere - Professional Resume",
    author=FULL_NAME,
)

styles = getSampleStyleSheet()

styles.add(ParagraphStyle(
    name="Name",
    fontName="Helvetica-Bold",
    fontSize=21,
    leading=25,
    textColor=NAVY,
    spaceAfter=4,
))

styles.add(ParagraphStyle(
    name="ProfessionalTitle",
    fontName="Helvetica-Bold",
    fontSize=8.5,
    leading=12,
    textColor=BLUE,
    spaceAfter=8,
))

styles.add(ParagraphStyle(
    name="Contact",
    fontName="Helvetica",
    fontSize=8,
    leading=12,
    textColor=GREY,
))

styles.add(ParagraphStyle(
    name="SectionHeading",
    fontName="Helvetica-Bold",
    fontSize=10,
    leading=13,
    textColor=BLUE,
    spaceBefore=12,
    spaceAfter=5,
))

styles.add(ParagraphStyle(
    name="BodyCustom",
    fontName="Helvetica",
    fontSize=8.5,
    leading=12.5,
    textColor=DARK,
    alignment=TA_LEFT,
))

styles.add(ParagraphStyle(
    name="JobTitle",
    fontName="Helvetica-Bold",
    fontSize=9,
    leading=12,
    textColor=NAVY,
    spaceAfter=2,
))

styles.add(ParagraphStyle(
    name="JobMeta",
    fontName="Helvetica-Oblique",
    fontSize=8,
    leading=11,
    textColor=GREY,
    spaceAfter=4,
))

styles.add(ParagraphStyle(
    name="BulletCustom",
    fontName="Helvetica",
    fontSize=8.3,
    leading=11.5,
    leftIndent=10,
    firstLineIndent=-7,
    textColor=DARK,
    spaceAfter=2,
))

story = []

# --------------------------------------------------
# HEADER
# --------------------------------------------------

story.append(Paragraph(FULL_NAME, styles["Name"]))
story.append(Paragraph(PROFESSIONAL_TITLE, styles["ProfessionalTitle"]))

contact_line = (
    f"{EMAIL} &nbsp; | &nbsp; {PHONE}<br/>"
    f"{LOCATION} &nbsp; | &nbsp; {LINKEDIN}<br/>"
    f"{GITHUB}"
)

story.append(Paragraph(contact_line, styles["Contact"]))
story.append(Spacer(1, 5))
story.append(HRFlowable(
    width="100%",
    thickness=1.2,
    color=BLUE,
))
story.append(Spacer(1, 5))

# --------------------------------------------------
# HELPER FUNCTIONS
# --------------------------------------------------

def add_section(title):
    story.append(Paragraph(title.upper(), styles["SectionHeading"]))
    story.append(HRFlowable(
        width="100%",
        thickness=0.5,
        color=LIGHT_GREY,
    ))
    story.append(Spacer(1, 5))


def add_paragraph(text):
    story.append(Paragraph(text, styles["BodyCustom"]))
    story.append(Spacer(1, 3))


def add_bullet(text):
    story.append(
        Paragraph(f"&bull; {text}", styles["BulletCustom"])
    )


def add_experience(title, organisation, dates, bullets):
    elements = [
        Paragraph(title, styles["JobTitle"]),
        Paragraph(
            f"{organisation} | {dates}",
            styles["JobMeta"],
        ),
    ]

    for bullet in bullets:
        elements.append(
            Paragraph(f"&bull; {bullet}", styles["BulletCustom"])
        )

    elements.append(Spacer(1, 6))
    story.append(KeepTogether(elements))


# --------------------------------------------------
# PROFESSIONAL SUMMARY
# --------------------------------------------------

add_section("Professional Summary")

add_paragraph(
    "Analytical professional with a background in legal research, "
    "compliance management, software development, and product thinking. "
    "Developing practical capabilities in AI and large language model "
    "evaluation, including factual verification, instruction adherence, "
    "reasoning assessment, and response quality analysis. "
    "Hands-on development experience with Python, Django, React, "
    "TypeScript, PostgreSQL, and REST APIs. "
    "Interested in roles involving AI evaluation, software engineering, "
    "technical analysis, and product development."
)

# --------------------------------------------------
# TECHNICAL SKILLS
# --------------------------------------------------

add_section("Technical Skills")

add_paragraph(
    "<b>Programming:</b> Python, JavaScript, TypeScript, HTML, CSS"
)

add_paragraph(
    "<b>Frameworks:</b> React, Django, Django REST Framework, Tailwind CSS"
)

add_paragraph(
    "<b>Databases and APIs:</b> PostgreSQL, REST APIs, JSON, Axios"
)

add_paragraph(
    "<b>Development Tools:</b> Git, GitHub, VS Code, Vite"
)

add_paragraph(
    "<b>AI Evaluation:</b> Prompt analysis, factual verification, "
    "instruction adherence, reasoning assessment, contextual relevance, "
    "response quality assessment"
)

add_paragraph(
    "<b>Professional:</b> Legal research, analytical writing, "
    "compliance monitoring, policy development, problem-solving, "
    "team supervision"
)

# --------------------------------------------------
# PROJECT EXPERIENCE
# --------------------------------------------------

add_section("Selected Projects")

add_experience(
    "PayMII | Payroll and Workforce Management SaaS",
    "Independent Software Development Project",
    "Ongoing",
    [
        "Developing a multi-tenant payroll and workforce management "
        "platform using Django, Django REST Framework, PostgreSQL, "
        "React, and TypeScript.",

        "Implemented organisation registration, membership management, "
        "employee records, and worker profile functionality.",

        "Developed role-based access control to manage permissions "
        "across organisation memberships.",

        "Created automated backend tests to verify application "
        "functionality and access permissions.",

        "Developing a responsive web dashboard as the frontend "
        "for the platform.",
    ],
)

add_experience(
    "AI and LLM Evaluation Portfolio",
    "Independent Practical Demonstrations",
    "Ongoing",
    [
        "Created evaluation exercises examining factual accuracy, "
        "instruction following, numerical reasoning, and contextual "
        "interpretation.",

        "Compared alternative AI-generated responses against explicit "
        "criteria and documented evaluator judgments.",

        "Examined unsupported claims, calculation errors, omissions, "
        "and inconsistencies in generated responses.",
    ],
)

# --------------------------------------------------
# PROFESSIONAL EXPERIENCE
# --------------------------------------------------

add_section("Professional Experience")

add_experience(
    "Compliance Manager",
    "BenoDesigns, Lagos",
    "Employment dates to be confirmed",
    [
        "Contributed to policy development and compliance monitoring.",
        "Conducted monitoring and auditing activities.",
        "Supervised a team of 16 personnel.",
        "Managed employment contracts and related documentation.",
    ],
)

add_experience(
    "English Tutor",
    "May and Steve Academy, Edo State",
    "August 2023 – April 2024",
    [
        "Delivered English language instruction and supported "
        "students' communication and writing development.",
    ],
)

add_experience(
    "Self-Employed Legal Services Professional",
    "Remote",
    "January 2019 – April 2020",
    [
        "Provided legal research and documentation support.",
        "Applied analytical reasoning to review information "
        "and address legal research requirements.",
    ],
)

# --------------------------------------------------
# EDUCATION
# --------------------------------------------------

add_section("Education")

add_paragraph(
    "<b>University of Benin</b><br/>"
    "Law degree – Bachelor of Laws (LL.B.)<br/>"
    "Graduation year: To be confirmed"
)

# --------------------------------------------------
# ADDITIONAL INFORMATION
# --------------------------------------------------

add_section("Professional Interests")

add_paragraph(
    "AI and LLM Evaluation | Software Engineering | "
    "Technical Analysis | Product Development | "
    "Remote Technology Opportunities"
)

# --------------------------------------------------
# FOOTER
# --------------------------------------------------

def draw_footer(canvas, doc):
    canvas.saveState()

    canvas.setStrokeColor(LIGHT_GREY)
    canvas.setLineWidth(0.5)
    canvas.line(
        18 * mm,
        12 * mm,
        A4[0] - 18 * mm,
        12 * mm,
    )

    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(GREY)

    canvas.drawString(
        18 * mm,
        8 * mm,
        "HAROLD EWERE | PROFESSIONAL RESUME",
    )

    canvas.drawRightString(
        A4[0] - 18 * mm,
        8 * mm,
        f"Page {doc.page}",
    )

    canvas.restoreState()


document.build(
    story,
    onFirstPage=draw_footer,
    onLaterPages=draw_footer,
)

print(f"CV successfully generated: {OUTPUT_FILE}")
