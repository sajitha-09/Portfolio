"""Generate Sajitha_CV.pdf from resume data (run once to (re)build the PDF asset)."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "Sajitha_CV.pdf")
PHOTO = os.path.join(os.path.dirname(__file__), "..", "public", "profile.png")

PRIMARY = HexColor("#2563EB")
ACCENT = HexColor("#8B5CF6")
INK = HexColor("#0F172A")
SLATE = HexColor("#475569")
LIGHT = HexColor("#94A3B8")

W, H = A4
LM = 18 * mm
RM = W - 18 * mm
COL2 = 122 * mm  # right column x start

c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("Sajitha M - Resume")
c.setAuthor("Sajitha M")


def wrap(text, font, size, max_w):
    c.setFont(font, size)
    words = text.split()
    lines, cur = [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if c.stringWidth(test, font, size) <= max_w:
            cur = test
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def para(text, x, y, max_w, size=8.6, leading=11.5, color=SLATE, font="Helvetica"):
    c.setFillColor(color)
    for line in wrap(text, font, size, max_w):
        c.setFont(font, size)
        c.drawString(x, y, line)
        y -= leading
    return y


def bullet(text, x, y, max_w, size=8.6, leading=11.5):
    c.setFillColor(PRIMARY)
    c.setFont("Helvetica-Bold", size)
    c.drawString(x, y, "\u2022")
    return para(text, x + 4 * mm, y, max_w - 4 * mm, size, leading)


def heading(text, x, y, w):
    c.setFillColor(PRIMARY)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(x, y, text.upper())
    c.setStrokeColor(ACCENT)
    c.setLineWidth(1.2)
    c.line(x, y - 3, x + w, y - 3)
    return y - 14


# Header
c.setFillColor(INK)
c.setFont("Helvetica-Bold", 24)
c.drawString(LM, H - 26 * mm, "SAJITHA M")
c.setFillColor(PRIMARY)
c.setFont("Helvetica-Bold", 12)
c.drawString(LM, H - 32 * mm, "Software Developer")

c.setFillColor(SLATE)
c.setFont("Helvetica", 8.3)
contacts = [
    "sajithasajitha613@gmail.com  |  +91 96008 58285",
    "5/257, Meenachipalayam, Namakkal Dt., Tamil Nadu",
    "linkedin.com/in/sajitha-m-822a07386  |  github.com/sajitha-09",
]
yy = H - 38 * mm
for line in contacts:
    c.drawString(LM, yy, line)
    yy -= 5 * mm

# Photo
try:
    img = ImageReader(PHOTO)
    iw, ih = 26 * mm, 32 * mm
    c.drawImage(img, RM - iw, H - 34 * mm, iw, ih, preserveAspectRatio=True,
                mask="auto")
except Exception:
    pass

c.setStrokeColor(HexColor("#E2E8F0"))
c.setLineWidth(0.8)
c.line(LM, H - 56 * mm, RM, H - 56 * mm)

LW = COL2 - LM - 6 * mm   # left column width
RW = RM - COL2            # right column width

# ---------- Left column ----------
ly = H - 64 * mm
ly = heading("About Me", LM, ly, LW)
ly = para(
    "Enthusiastic Computer Science and Business Systems student with strong "
    "problem-solving and technical skills. Seeking an opportunity to start my "
    "career in a reputed organization, gain industry experience, and grow "
    "professionally while contributing effectively to the company.",
    LM, ly, LW,
)

ly -= 8
ly = heading("Projects", LM, ly, LW)
c.setFillColor(INK)
c.setFont("Helvetica-Bold", 9.5)
c.drawString(LM, ly, "Crop and Soil Management")
ly -= 12
ly = bullet(
    "Developed an AI-based Farmers Disease Diagnostic Portal using CNN and SVM "
    "for crop and livestock disease detection, integrated with NLP and "
    "sensor-based real-time analysis for smart crop and fertilizer "
    "recommendations.", LM, ly, LW)
c.setFillColor(INK)
c.setFont("Helvetica-Oblique", 8.2)
c.drawString(LM, ly, "Tech: Python, CSS, HTML, SQL, Bootstrap")
ly -= 14

c.setFillColor(INK)
c.setFont("Helvetica-Bold", 9.5)
c.drawString(LM, ly, "E-Learning System (Web Development)")
ly -= 12
ly = bullet(
    "Built a responsive e-learning web app using React with interactive UI "
    "components, dynamic content rendering and course browsing, optimized for a "
    "seamless experience across devices.", LM, ly, LW)
c.setFillColor(INK)
c.setFont("Helvetica-Oblique", 8.2)
c.drawString(LM, ly, "Tech: JavaScript, CSS, HTML, Bootstrap, API, Netlify")
ly -= 10
c.setFillColor(PRIMARY)
c.setFont("Helvetica", 8.2)
c.drawString(LM, ly, "elegant-daffodil-b28708.netlify.app")
ly -= 16

ly = heading("Internships", LM, ly, LW)
c.setFillColor(INK)
c.setFont("Helvetica-Bold", 9.5)
c.drawString(LM, ly, "SQL and Data Science  -  Litz Tech")
ly -= 12
ly = bullet(
    "Completed an internship on a Car Rental Management System using SQL and "
    "Data Science concepts for database management and data analysis.",
    LM, ly, LW)
ly -= 4
c.setFillColor(INK)
c.setFont("Helvetica-Bold", 9.5)
c.drawString(LM, ly, "Cloud Computing (AWS/Azure)  -  Litz Tech")
ly -= 12
ly = bullet(
    "Designed scalable cloud infrastructure using AWS/Azure with hands-on "
    "experience in networking, storage, compute services and infrastructure "
    "automation.", LM, ly, LW)

# ---------- Right column ----------
ry = H - 64 * mm
ry = heading("Education", COL2, ry, RW)
c.setFillColor(INK)
c.setFont("Helvetica-Bold", 9)
for line in wrap("B.Tech Computer Science and Business Systems (CGPA: 8.35)",
                 "Helvetica-Bold", 9, RW):
    c.drawString(COL2, ry, line)
    ry -= 11
c.setFillColor(PRIMARY)
c.setFont("Helvetica-Bold", 8.3)
c.drawString(COL2, ry, "VSB Engineering College")
ry -= 10
c.setFillColor(LIGHT)
c.setFont("Helvetica", 8)
c.drawString(COL2, ry, "September 2023 - Present")
ry -= 16

c.setFillColor(INK)
c.setFont("Helvetica-Bold", 9)
for line in wrap("Higher Secondary Education (12th - 71%)",
                 "Helvetica-Bold", 9, RW):
    c.drawString(COL2, ry, line)
    ry -= 11
c.setFillColor(PRIMARY)
c.setFont("Helvetica-Bold", 8.3)
for line in wrap("Vivekananda Matric Higher Secondary School",
                 "Helvetica-Bold", 8.3, RW):
    c.drawString(COL2, ry, line)
    ry -= 10
c.setFillColor(LIGHT)
c.setFont("Helvetica", 8)
c.drawString(COL2, ry, "June 2022 - March 2023")
ry -= 18

ry = heading("Technical Skills", COL2, ry, RW)
c.setFillColor(SLATE)
c.setFont("Helvetica", 8.6)
for s in ["Java", "Python", "HTML", "CSS", "MS Office Suite (Excel, Word, PowerPoint)"]:
    c.setFillColor(PRIMARY)
    c.drawString(COL2, ry, "\u2022")
    c.setFillColor(SLATE)
    for line in wrap(s, "Helvetica", 8.6, RW - 4 * mm):
        c.drawString(COL2 + 4 * mm, ry, line)
        ry -= 11
ry -= 6

ry = heading("Tools", COL2, ry, RW)
c.setFillColor(SLATE)
for s in ["IntelliJ IDEA", "Visual Studio Code", "GitHub", "Netlify"]:
    c.setFillColor(PRIMARY)
    c.drawString(COL2, ry, "\u2022")
    c.setFillColor(SLATE)
    c.drawString(COL2 + 4 * mm, ry, s)
    ry -= 11
ry -= 6

ry = heading("Soft Skills", COL2, ry, RW)
c.setFillColor(SLATE)
for s in ["Communication", "Team Collaboration", "Time Management",
          "Adaptability", "Creativity & Innovation", "Planning & Organisation"]:
    c.setFillColor(PRIMARY)
    c.drawString(COL2, ry, "\u2022")
    c.setFillColor(SLATE)
    c.drawString(COL2 + 4 * mm, ry, s)
    ry -= 11
ry -= 6

ry = heading("Languages", COL2, ry, RW)
c.setFillColor(SLATE)
for s in ["Tamil (Native)", "English"]:
    c.setFillColor(PRIMARY)
    c.drawString(COL2, ry, "\u2022")
    c.setFillColor(SLATE)
    c.drawString(COL2 + 4 * mm, ry, s)
    ry -= 11

# ---------- Certifications (full width, bottom) ----------
by = min(ly, ry) - 12
by = heading("Certifications", LM, by, RM - LM)
certs = [
    "AWS Certification - Udemy",
    "Data Science & Cloud Computing - NASSCOM",
    "Cloud Computing - NPTEL",
    "Java Foundation & Python Foundation - Infosys Springboard",
    "Agentblazer Champion 2025 Badge - Salesforce",
    "Data Analyst (Course Completion Badge) - SAP",
]
colw = (RM - LM) / 2
for i, cert in enumerate(certs):
    cx = LM if i % 2 == 0 else LM + colw
    if i % 2 == 0 and i > 0:
        by -= 11
    yrow = by
    c.setFillColor(PRIMARY)
    c.setFont("Helvetica-Bold", 8.6)
    c.drawString(cx, yrow, "\u2022")
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 8.6)
    c.drawString(cx + 4 * mm, yrow, cert)

c.showPage()
c.save()
print("wrote", os.path.abspath(OUT))
