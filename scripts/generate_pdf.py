import sys, os
sys.path.insert(0, os.path.join(os.environ.get('PDF_SKILL_DIR', '/home/z/my-project/skills/pdf'), 'scripts'))

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch, cm
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Image, Table, TableStyle,
    PageBreak, Preformatted, KeepTogether
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib import colors

# ===== FONT REGISTRATION =====
FONT_DIR = '/usr/share/fonts'
pdfmetrics.registerFont(TTFont('DejaVuMono', f'{FONT_DIR}/truetype/dejavu/DejaVuSansMono.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans', f'{FONT_DIR}/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DejaVuSans-Bold', f'{FONT_DIR}/truetype/dejavu/DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('Tinos', f'{FONT_DIR}/truetype/english/Carlito-Regular.ttf'))
pdfmetrics.registerFont(TTFont('Tinos-Bold', f'{FONT_DIR}/truetype/english/Carlito-Bold.ttf'))

# ===== COLOR PALETTE =====
NETFLIX_RED = HexColor('#E50914')
DARK_BG = HexColor('#141414')
LIGHT_GRAY = HexColor('#808080')
MEDIUM_GRAY = HexColor('#b3b3b3')
CODE_BG = HexColor('#2d2d2d')

# ===== STYLES =====
styles = getSampleStyleSheet()

style_title = ParagraphStyle(
    'CustomTitle', parent=styles['Title'],
    fontName='Tinos-Bold', fontSize=28, leading=34,
    textColor=NETFLIX_RED, spaceAfter=6, alignment=TA_CENTER
)

style_subtitle = ParagraphStyle(
    'CustomSubtitle', parent=styles['Normal'],
    fontName='Tinos', fontSize=14, leading=18,
    textColor=MEDIUM_GRAY, spaceAfter=20, alignment=TA_CENTER
)

style_heading = ParagraphStyle(
    'CustomHeading', parent=styles['Heading1'],
    fontName='Tinos-Bold', fontSize=16, leading=22,
    textColor=black, spaceBefore=16, spaceAfter=8
)

style_body = ParagraphStyle(
    'CustomBody', parent=styles['Normal'],
    fontName='Tinos', fontSize=11, leading=17,
    textColor=black, spaceAfter=8, alignment=TA_JUSTIFY
)

style_code_title = ParagraphStyle(
    'CodeTitle', parent=styles['Normal'],
    fontName='DejaVuSans-Bold', fontSize=10, leading=14,
    textColor=HexColor('#54b9c5'), spaceBefore=12, spaceAfter=4
)

style_code = ParagraphStyle(
    'CodeBlock', parent=styles['Normal'],
    fontName='DejaVuMono', fontSize=7.5, leading=10,
    textColor=HexColor('#e5e5e5'), leftIndent=10, rightIndent=10,
    spaceAfter=4, backColor=CODE_BG, borderPadding=8
)

style_git = ParagraphStyle(
    'GitCmd', parent=styles['Normal'],
    fontName='DejaVuMono', fontSize=9, leading=14,
    textColor=HexColor('#46d369'), leftIndent=20,
    spaceAfter=2
)

style_link = ParagraphStyle(
    'LinkStyle', parent=styles['Normal'],
    fontName='DejaVuMono', fontSize=9, leading=14,
    textColor=HexColor('#0366d6'), leftIndent=20,
    spaceAfter=2
)

style_footer_text = ParagraphStyle(
    'FooterText', parent=styles['Normal'],
    fontName='Tinos', fontSize=9, leading=12,
    textColor=LIGHT_GRAY, alignment=TA_CENTER, spaceBefore=20
)

# ===== DOCUMENT =====
output_path = '/home/z/my-project/download/Task-Netflix-Homepage-Clone.pdf'
doc = SimpleDocTemplate(
    output_path,
    pagesize=A4,
    leftMargin=1.2*inch, rightMargin=1.2*inch,
    topMargin=1*inch, bottomMargin=1*inch,
    title='Task - Netflix Homepage Clone',
    author='Navadeep',
    subject='Netflix Homepage Clone - UI Clone Project'
)

story = []
W = A4[0] - 2.4*inch  # content width

# ========== PAGE 1: TITLE & INFO ==========
story.append(Spacer(1, 80))
story.append(Paragraph('Task 1 - Netflix Homepage Clone', style_title))
story.append(Spacer(1, 8))
story.append(Paragraph('UI Clone Project Submission', style_subtitle))
story.append(Spacer(1, 30))

# Info table
info_data = [
    ['Student Name:', 'Navadeep'],
    ['Project:', 'Netflix Homepage UI Clone'],
    ['Technologies:', 'HTML, CSS, JavaScript'],
    ['Framework:', 'Vanilla HTML/CSS/JS + Next.js (React)'],
    ['Hosting:', 'GitHub Pages / Vercel'],
]

info_table = Table(info_data, colWidths=[1.5*inch, W - 1.5*inch])
info_table.setStyle(TableStyle([
    ('FONTNAME', (0, 0), (0, -1), 'Tinos-Bold'),
    ('FONTNAME', (1, 0), (1, -1), 'Tinos'),
    ('FONTSIZE', (0, 0), (-1, -1), 12),
    ('TEXTCOLOR', (0, 0), (-1, -1), black),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
    ('TOPPADDING', (0, 0), (-1, -1), 4),
    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ('LINEBELOW', (0, 0), (-1, -2), 0.5, HexColor('#e0e0e0')),
]))
story.append(info_table)
story.append(Spacer(1, 20))

# Project Description
story.append(Paragraph('Project Description', style_heading))
story.append(Paragraph(
    'Developed a pixel-perfect responsive clone of the Netflix homepage using HTML, CSS, and JavaScript. '
    'The project faithfully recreates the key UI components of Netflix including the fixed navigation bar with search '
    'functionality and profile dropdown, a cinematic hero billboard section featuring a featured show with gradient overlays, '
    'multiple horizontally scrollable content rows with hover-to-expand movie cards displaying match percentages and genre tags, '
    'a special Top 10 row with large numbered rankings and poster-style cards, and a comprehensive footer with social media '
    'icons and organized link columns. The design uses Netflix\'s signature dark theme (#141414 background) with the iconic red '
    'accent color (#E50914). The layout is fully responsive across desktop, tablet, and mobile breakpoints with smooth CSS '
    'transitions, scroll-triggered navbar styling, and interactive JavaScript features including toast notifications, content '
    'row carousel scrolling with arrow navigation, and dynamic dropdown menus.',
    style_body
))

story.append(Paragraph('Technologies Used', style_heading))
tech_data = [
    ['Technology', 'Purpose'],
    ['HTML5', 'Semantic page structure, accessibility attributes'],
    ['CSS3', 'Flexbox/Grid layouts, animations, transitions, responsive design'],
    ['JavaScript (ES6+)', 'DOM manipulation, event handling, dynamic content generation'],
    ['Next.js / React', 'Component-based architecture for the live demo version'],
    ['TypeScript', 'Type safety in the Next.js version'],
    ['Tailwind CSS', 'Utility-first CSS framework (Next.js version)'],
    ['Git & GitHub', 'Version control and code hosting'],
]

tech_table = Table(tech_data, colWidths=[1.8*inch, W - 1.8*inch])
tech_table.setStyle(TableStyle([
    ('FONTNAME', (0, 0), (-1, 0), 'Tinos-Bold'),
    ('FONTNAME', (0, 1), (0, -1), 'DejaVuMono'),
    ('FONTNAME', (1, 1), (1, -1), 'Tinos'),
    ('FONTSIZE', (0, 0), (-1, -1), 9),
    ('BACKGROUND', (0, 0), (-1, 0), HexColor('#f0f0f0')),
    ('TEXTCOLOR', (0, 0), (-1, 0), black),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ('TOPPADDING', (0, 0), (-1, -1), 6),
    ('LEFTPADDING', (0, 0), (-1, -1), 8),
    ('GRID', (0, 0), (-1, -1), 0.5, HexColor('#dddddd')),
    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
]))
story.append(tech_table)
story.append(Spacer(1, 20))

# Git Commands
story.append(Paragraph('Git Commands Used', style_heading))
git_commands = [
    'git init',
    'git add .',
    'git commit -m "Netflix Homepage Clone - HTML, CSS, JS"',
    'git branch -M main',
    'git remote add origin https://github.com/Navadeep3117/netflix-clone.git',
    'git push -u origin main',
]
for cmd in git_commands:
    story.append(Paragraph(f'$ {cmd}', style_git))

story.append(Spacer(1, 16))

# Links
story.append(Paragraph('GitHub Repository', style_heading))
story.append(Paragraph('https://github.com/Navadeep3117/netflix-clone', style_link))

story.append(Paragraph('Live Demo', style_heading))
story.append(Paragraph('https://navadeep3117.github.io/netflix-clone/', style_link))

# ========== PAGE 2+: SCREENSHOTS ==========
story.append(PageBreak())
story.append(Paragraph('Screenshots', style_heading))
story.append(Paragraph(
    'The following screenshots demonstrate the Netflix homepage clone running in a browser, showcasing '
    'the complete UI with navigation bar, hero billboard, content rows, and footer section. The design '
    'accurately replicates Netflix\'s dark theme with proper spacing, typography, and interactive elements.',
    style_body
))

# Add screenshots
screenshot_dir = '/home/z/my-project/download'
screenshots = [
    ('netflix-screenshot-1.png', 'Homepage - Hero Billboard and Navigation Bar'),
    ('netflix-screenshot-2.png', 'Content Rows - Trending Now, Top 10, Popular on Netflix'),
    ('netflix-screenshot-3.png', 'Footer Section with Social Links and Footer Navigation'),
]

for filename, caption in screenshots:
    filepath = os.path.join(screenshot_dir, filename)
    if os.path.exists(filepath):
        story.append(Spacer(1, 8))
        img = Image(filepath, width=W, height=W * 0.5625)
        img.hAlign = 'CENTER'
        story.append(img)
        story.append(Paragraph(caption, ParagraphStyle(
            'Caption', parent=styles['Normal'],
            fontName='Tinos', fontSize=9, leading=12,
            textColor=LIGHT_GRAY, alignment=TA_CENTER, spaceBefore=4, spaceAfter=12
        )))
    else:
        story.append(Paragraph(f'[Screenshot: {filename} - {caption}]', style_body))

# ========== CODE SNIPPETS ==========
story.append(PageBreak())
story.append(Paragraph('Code Snippets', style_heading))
story.append(Paragraph(
    'The following code snippets showcase the key implementation details of the Netflix homepage clone, '
    'including the HTML structure, CSS styling for components, and JavaScript functionality for interactivity. '
    'The complete source code is available in the GitHub repository linked above.',
    style_body
))

# index.html snippet
story.append(Paragraph('index.html - Navigation Bar Structure', style_code_title))
html_snippet = ('&lt;nav class="netflix-nav" id="navbar"&gt;\n'
    '&lt;span class="netflix-nav__logo"&gt;NETFLIX&lt;/span&gt;\n'
    '&lt;ul class="netflix-nav__links"&gt;\n'
    '  &lt;li&gt;&lt;a class="netflix-nav__link active" href="#"&gt;Home&lt;/a&gt;&lt;/li&gt;\n'
    '  &lt;li&gt;&lt;a class="netflix-nav__link" href="#"&gt;TV Shows&lt;/a&gt;&lt;/li&gt;\n'
    '  &lt;li&gt;&lt;a class="netflix-nav__link" href="#"&gt;Movies&lt;/a&gt;&lt;/li&gt;\n'
    '  &lt;li&gt;&lt;a class="netflix-nav__link" href="#"&gt;New &amp;amp; Popular&lt;/a&gt;&lt;/li&gt;\n'
    '  &lt;li&gt;&lt;a class="netflix-nav__link" href="#"&gt;My List&lt;/a&gt;&lt;/li&gt;\n'
    '&lt;/ul&gt;\n'
    '&lt;div class="netflix-nav__right"&gt;\n'
    '  &lt;div class="netflix-nav__search" id="searchBox"&gt;...&lt;/div&gt;\n'
    '  &lt;div class="netflix-nav__profile" id="profileMenu"&gt;...&lt;/div&gt;\n'
    '&lt;/div&gt;\n'
    '&lt;/nav&gt;')
story.append(Paragraph(html_snippet.replace('\n', '<br/>'), style_code))

# CSS snippet
story.append(Paragraph('style.css - Card Hover Effect and Animations', style_code_title))
css_snippet = ('.netflix-card {\n'
    '  flex: 0 0 auto;\n'
    '  width: 240px;\n'
    '  border-radius: 4px;\n'
    '  transition: transform 0.3s ease, box-shadow 0.3s ease;\n'
    '}\n'
    '.netflix-card:hover {\n'
    '  transform: scale(1.35);\n'
    '  z-index: 20;\n'
    '  box-shadow: 0 10px 40px rgba(0,0,0,0.7);\n'
    '  transition: transform 0.3s ease 0.4s, box-shadow 0.3s ease 0.4s;\n'
    '}')
story.append(Paragraph(css_snippet.replace('\n', '<br/>'), style_code))

story.append(PageBreak())

# JS snippet
story.append(Paragraph('script.js - Dynamic Content Row Generation', style_code_title))
js_snippet = ('function createRow(title, items, showExplore) {\n'
    '  const row = document.createElement("div");\n'
    '  row.className = "netflix-row";\n'
    '  const slider = document.createElement("div");\n'
    '  slider.className = "netflix-row__slider";\n'
    '  items.forEach(item =&gt; slider.appendChild(createCard(item)));\n'
    '  leftArrow.addEventListener("click", () =&gt;\n'
    '    slider.scrollBy({ left: -slider.clientWidth*0.8, behavior:"smooth" })\n'
    '  );\n'
    '  rightArrow.addEventListener("click", () =&gt;\n'
    '    slider.scrollBy({ left: slider.clientWidth*0.8, behavior:"smooth" })\n'
    '  );\n'
    '  return row;\n'
    '}')
story.append(Paragraph(js_snippet.replace('\n', '<br/>').replace('  ', '&nbsp;&nbsp;'), style_code))

story.append(Spacer(1, 16))

# Billboard CSS
story.append(Paragraph('style.css - Hero Billboard with Gradient Overlays', style_code_title))
billboard_css = ('.netflix-billboard__bg::after {\n'
    '  content: \'\';\n'
    '  position: absolute;\n'
    '  inset: 0;\n'
    '  background: linear-gradient(\n'
    '    to right,\n'
    '    rgba(20,20,20,0.9) 0%,\n'
    '    rgba(20,20,20,0.4) 30%,\n'
    '    rgba(20,20,20,0.1) 60%,\n'
    '    transparent 100%\n'
    '  );\n'
    '}\n'
    '.netflix-billboard__bg::before {\n'
    '  content: \'\';\n'
    '  position: absolute;\n'
    '  bottom: 0; left: 0; right: 0;\n'
    '  height: 200px;\n'
    '  background: linear-gradient(to top, #141414 0%, transparent 100%);\n'
    '  z-index: 1;\n'
    '}')
story.append(Paragraph(billboard_css.replace('\n', '<br/>').replace('  ', '&nbsp;&nbsp;'), style_code))

story.append(Spacer(1, 20))

# Navbar scroll JS
story.append(Paragraph('script.js - Navbar Scroll Effect and Toast Notifications', style_code_title))
nav_js = ('window.addEventListener("scroll", () =&gt; {\n'
    '  const navbar = document.getElementById("navbar");\n'
    '  if (window.scrollY &gt; 50) {\n'
    '    navbar.classList.add("scrolled");\n'
    '  } else {\n'
    '    navbar.classList.remove("scrolled");\n'
    '  }\n'
    '});\n'
    '\n'
    'let toastTimeout;\n'
    'function showToast(msg) {\n'
    '  const toast = document.getElementById("toast");\n'
    '  toast.textContent = msg;\n'
    '  toast.classList.add("show");\n'
    '  clearTimeout(toastTimeout);\n'
    '  toastTimeout = setTimeout(() =&gt; toast.classList.remove("show"), 2500);\n'
    '}')
story.append(Paragraph(nav_js.replace('\n', '<br/>').replace('  ', '&nbsp;&nbsp;'), style_code))

# ===== BUILD =====
doc.build(story)
print(f'PDF generated: {output_path}')