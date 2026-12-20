NAME = "OSAGIEDE HAROLD EWERE"

EMAIL = "haroldosagiede@gmail.com"
PHONE = "+234 812-602-1600"
LINKEDIN = "https://www.linkedin.com/in/harold-osagiede/"
GITHUB = "https://github.com/HaroldAll"
LOCATION = "Nigeria"
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
    KeepTogether,
)

# ============================================================
# PERSONAL INFORMATION
# ============================================================

NAME = "OSAGIEDE HAROLD EWERE"

PROFESSIONAL_TITLE = (
    "AI EVALUATION | SOFTWARE DEVELOPMENT | PRODUCT OPERATIONS"
)

EMAIL = "haroldosagiede@gmail.com"
PHONE = "+234 812-602-1600"
LOCATION = "Nigeria"

LINKEDIN = "https://www.linkedin.com/in/harold-osagiede/"
GITHUB = "https://github.com/HaroldAll"

# ============================================================
# OUTPUT CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parent
OUTPUT_DIR = BASE_DIR / "public"
OUTPUT_FILE = OUTPUT_DIR / "Harold-Resume.pdf"

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# ============================================================
# COLOUR PALETTE
# ============================================================

NAVY = colors.HexColor("#101B35")
BLUE = colors.HexColor("#2563EB")
DARK = colors.HexColor("#263247")
GREY = colors.HexColor("#64748B")
LIGHT_GREY = colors.HexColor("#E2E8F0")
WHITE = colors.white

# ============================================================
# DOCUMENT CONFIGURATION
# ============================================================

document = SimpleDocTemplate(
    str(OUTPUT_FILE),
    pagesize=A4,
    rightMargin=19 * mm,
    leftMargin=19 * mm,
    topMargin=16 * mm,
    bottomMargin=19 * mm,
    title=f"{NAME} - Professional Resume",
    author=NAME,
    subject="AI Evaluation, Software Development and Product Operations",
)

# ============================================================
# TEXT STYLES
# ============================================================

styles = getSampleStyleSheet()

styles.add(
    ParagraphStyle(
        name="CandidateName",
        parent=styles["Title"],
        fontName="Helvetica-Bold",
        fontSize=22,
        leading=26,
        textColor=NAVY,
        alignment=TA_CENTER,
        spaceAfter=5,
    )
)

styles.add(
    ParagraphStyle(
        name="ProfessionalTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=8,
        leading=12,
        textColor=BLUE,
        alignment=TA_CENTER,
        spaceAfter=9,
    )
)

styles.add(
    ParagraphStyle(
        name="Contact",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=8,
        leading=12,
        textColor=GREY,
        alignment=TA_CENTER,
    )
)

styles.add(
    ParagraphStyle(
        name="SectionHeading",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=10,
        leading=13,
        textColor=NAVY,
        spaceBefore=10,
        spaceAfter=5,
        keepWithNext=True,
    )
)

styles.add(
    ParagraphStyle(
        name="BodyTextCustom",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=8.5,
        leading=12.5,
        textColor=DARK,
        spaceAfter=4,
    )
)

styles.add(
    ParagraphStyle(
        name="JobTitle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=9,
        leading=12,
        textColor=NAVY,
        spaceBefore=5,
        spaceAfter=2,
        keepWithNext=True,
    )
)

styles.add(
    ParagraphStyle(
        name="SubText",
        parent=styles["Normal"],
        fontName="Helvetica-Oblique",
        fontSize=8,
        leading=11,
        textColor=GREY,
        spaceAfter=3,
        keepWithNext=True,
    )
)

styles.add(
    ParagraphStyle(
        name="BulletCustom",
        parent=styles["BodyText"],
        fontName="Helvetica",
        fontSize=8.2,
        leading=11.5,
        textColor=DARK,
        leftIndent=11,
        firstLineIndent=-8,
        bulletIndent=0,
        spaceAfter=2,
    )
)

# ============================================================
# HELPER FUNCTIONS
# ============================================================

story = []


def add_paragraph(text, style="BodyTextCustom"):
    story.append(Paragraph(text, styles[style]))


def add_section(title):
    story.append(Paragraph(title.upper(), styles["SectionHeading"]))
    story.append(
        HRFlowable(
            width="100%",
            thickness=0.8,
            color=LIGHT_GREY,
            spaceAfter=5,
        )
    )


def add_bullet(text):
    story.append(
        Paragraph(
            f"&bull; {text}",
            styles["BulletCustom"],
        )
    )


def add_job(title, organisation, location, dates=None):
    heading = Paragraph(title, styles["JobTitle"])

    details = f"{organisation} | {location}"
    if dates:
        details += f" | {dates}"

    subheading = Paragraph(
        escape(details),
        styles["SubText"],
    )

    story.append(KeepTogether([heading, subheading]))


# ============================================================
# HEADER
# ============================================================

add_paragraph(NAME, "CandidateName")
add_paragraph(PROFESSIONAL_TITLE, "ProfessionalTitle")

email_link = (
    f'<link href="mailto:{escape(EMAIL)}" color="#2563EB">'
    f'{escape(EMAIL)}</link>'
)

linkedin_link = (
    f'<link href="{escape(LINKEDIN)}" color="#2563EB">'
    "LinkedIn</link>"
)

github_link = (
    f'<link href="{escape(GITHUB)}" color="#2563EB">'
    "GitHub</link>"
)

contact_content = (
    f"{escape(PHONE)}  |  {escape(LOCATION)}<br/>"
    f"{email_link}  |  {linkedin_link}  |  {github_link}"
)

add_paragraph(contact_content, "Contact")

story.append(Spacer(1, 7))
story.append(
    HRFlowable(
        width="100%",
        thickness=1.2,
        color=BLUE,
        spaceAfter=5,
    )
)

# ============================================================
# PROFESSIONAL SUMMARY
# ============================================================

add_section("Professional Summary")

add_paragraph(
    "Law graduate and multidisciplinary technology professional "
    "with experience spanning legal services, compliance management, "
    "education, product development and software engineering. "
    "Developing practical expertise in Python, Django, React, "
    "TypeScript and PostgreSQL through the design and implementation "
    "of PayMII, a payroll and workforce management platform. "
    "Interested in AI evaluation, large language model assessment, "
    "software development and technology-driven problem solving. "
    "Brings analytical reasoning, structured research, attention to "
    "detail and an understanding of policy, procedures and compliance."
)

# ============================================================
# CORE COMPETENCIES
# ============================================================

add_section("Core Competencies")

competencies = [
    "AI and LLM response evaluation",
    "Instruction-following assessment",
    "Factual accuracy and reasoning analysis",
    "Python and Django development",
    "React and TypeScript development",
    "REST API development",
    "PostgreSQL and database fundamentals",
    "Product analysis and problem solving",
    "Legal research and analytical writing",
    "Compliance monitoring and policy development",
    "Technical documentation and quality review",
    "Git and GitHub version control",
]

competency_rows = []

for index in range(0, len(competencies), 2):
    left = Paragraph(
        f"&bull; {escape(competencies[index])}",
        styles["BodyTextCustom"],
    )

    right = ""

    if index + 1 < len(competencies):
        right = Paragraph(
            f"&bull; {escape(competencies[index + 1])}",
            styles["BodyTextCustom"],
        )

    competency_rows.append([left, right])

competency_table = Table(
    competency_rows,
    colWidths=[86 * mm, 86 * mm],
)

competency_table.setStyle(
    TableStyle(
        [
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 8),
            ("TOPPADDING", (0, 0), (-1, -1), 1),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
        ]
    )
)

story.append(competency_table)

# ============================================================
# TECHNICAL SKILLS
# ============================================================

add_section("Technical Skills")

add_paragraph(
    "<b>Programming:</b> Python, JavaScript, TypeScript, HTML and CSS."
)

add_paragraph(
    "<b>Frameworks and Libraries:</b> Django, Django REST Framework, "
    "React, Tailwind CSS and Axios."
)

add_paragraph(
    "<b>Databases and APIs:</b> PostgreSQL, REST APIs and JSON."
)

add_paragraph(
    "<b>Development Tools:</b> Git, GitHub, Visual Studio Code, "
    "Vite and Postman."
)

add_paragraph(
    "<b>Professional Tools:</b> Microsoft Office, Canva, "
    "technical documentation and digital research."
)

# ============================================================
# PROJECT EXPERIENCE
# ============================================================

add_section("Selected Software Development Project")

add_job(
    "Founder / Developer – PayMII",
    "Independent Software Development Project",
    "Nigeria",
    "Ongoing",
)

add_paragraph(
    "PayMII is a multi-tenant payroll automation and workforce "
    "management platform under active development, initially "
    "targeting the Nigerian market."
)

add_bullet(
    "Designed and implemented organisation registration and "
    "membership management functionality."
)

add_bullet(
    "Developed employee management features supporting multiple "
    "worker categories and employment arrangements."
)

add_bullet(
    "Implemented role-based access controls for organisation "
    "owners, administrators, human resources and payroll users."
)

add_bullet(
    "Built REST API functionality using Python, Django and "
    "Django REST Framework."
)

add_bullet(
    "Used PostgreSQL for relational data management and "
    "automated tests to verify backend functionality."
)

add_bullet(
    "Developed a React and TypeScript frontend dashboard prototype."
)

add_paragraph(
    f'<b>Project repository:</b> '
    f'<link href="{escape(GITHUB + "/PayMII")}" color="#2563EB">'
    f'{escape(GITHUB + "/PayMII")}</link>'
)

# ============================================================
# AI EVALUATION PORTFOLIO
# ============================================================

add_section("AI Evaluation Portfolio")

add_paragraph(
    "Self-initiated portfolio demonstrations designed to show "
    "structured assessment of AI-generated responses. These "
    "examples are independent exercises and are not presented "
    "as professional AI annotation employment."
)

add_job(
    "Numerical Reasoning Evaluation",
    "Independent Portfolio Demonstration",
    "AI Evaluation",
)

add_bullet(
    "Compared alternative AI responses to a percentage-discount "
    "problem involving an original price of ₦80,000."
)

add_bullet(
    "Evaluated arithmetic accuracy, calculation methodology "
    "and correctness of the final answer."
)

add_job(
    "Instruction-Following Evaluation",
    "Independent Portfolio Demonstration",
    "AI Evaluation",
)

add_bullet(
    "Assessed whether generated responses followed specified "
    "responsibilities, deadlines and source instructions."
)

add_bullet(
    "Identified unsupported assumptions, invented deadlines "
    "and deviations from the original instructions."
)

add_job(
    "Factual Accuracy Evaluation",
    "Independent Portfolio Demonstration",
    "AI Evaluation",
)

add_bullet(
    "Evaluated responses against supplied revenue and expense data."
)

add_bullet(
    "Identified incorrect calculations, unsupported conclusions "
    "and fabricated explanations."
)

add_job(
    "Code Review and Quality Assessment",
    "Independent Portfolio Demonstration",
    "Software Engineering",
)

add_bullet(
    "Reviewed code for input validation, error handling, "
    "security considerations and maintainability."
)

# ============================================================
# PROFESSIONAL EXPERIENCE
# ============================================================

add_section("Professional Experience")

add_job(
    "Compliance Manager",
    "BenoDesigns",
    "Lagos, Nigeria",
)

add_bullet(
    "Contributed to the development and implementation of "
    "organisational policies and compliance procedures."
)

add_bullet(
    "Monitored operational compliance and supported internal "
    "auditing and review activities."
)

add_bullet(
    "Supervised and coordinated a team of 16 personnel."
)

add_bullet(
    "Managed employment documentation and supported the "
    "preparation and administration of employment contracts."
)

add_job(
    "English Tutor",
    "May and Steve Academy",
    "Edo State, Nigeria",
    "August 2023 – April 2024",
)

add_bullet(
    "Delivered English language instruction and supported "
    "students in developing their reading, writing and "
    "communication skills."
)

add_bullet(
    "Prepared learning materials and assessed student progress."
)

add_job(
    "Legal Services Professional",
    "Self-Employed",
    "Remote",
    "January 2019 – April 2020",
)

add_bullet(
    "Provided legal research and documentation support."
)

add_bullet(
    "Applied analytical reasoning to legal issues and "
    "document review."
)

# ============================================================
# EDUCATION
# ============================================================

add_section("Education")

add_job(
    "Bachelor of Laws (LL.B.)",
    "University of Benin",
    "Benin City, Nigeria",
)

add_paragraph(
    "Legal education with an academic foundation in legal "
    "research, statutory interpretation, legal analysis "
    "and structured argumentation."
)

# ============================================================
# PROFESSIONAL INTERESTS
# ============================================================

add_section("Professional Interests")

add_paragraph(
    "Artificial intelligence evaluation, large language model "
    "quality assessment, software engineering, product development, "
    "technology policy, digital transformation and compliance systems."
)

# ============================================================
# FOOTER
# ============================================================

def add_page_footer(canvas, doc):
    canvas.saveState()

    page_width, _ = A4

    canvas.setStrokeColor(LIGHT_GREY)
    canvas.setLineWidth(0.5)

    canvas.line(
        19 * mm,
        14 * mm,
        page_width - 19 * mm,
        14 * mm,
    )

    canvas.setFont("Helvetica", 7)
    canvas.setFillColor(GREY)

    canvas.drawString(
        19 * mm,
        9 * mm,
        "OSAGIEDE HAROLD EWERE | PROFESSIONAL RESUME",
    )

    canvas.drawRightString(
        page_width - 19 * mm,
        9 * mm,
        f"Page {doc.page}",
    )

    canvas.restoreState()


# ============================================================
# GENERATE PDF
# ============================================================

document.build(
    story,
    onFirstPage=add_page_footer,
    onLaterPages=add_page_footer,
)

print("=" * 55)
print("CV SUCCESSFULLY GENERATED")
print("=" * 55)
print(f"File location: {OUTPUT_FILE}")
print(f"File size: {OUTPUT_FILE.stat().st_size:,} bytes")
print("=" * 55)
