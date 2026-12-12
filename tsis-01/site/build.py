#!/usr/bin/env python3
"""Build the portfolio's static pages from shared templates and translations."""

import html
import json
from pathlib import Path
from string import Template


ROOT = Path(__file__).resolve().parent

LANGUAGES = ("kk", "ru", "en")
LANGUAGE_NAMES = {
    "kk": "Қазақша",
    "ru": "Русский",
    "en": "English",
}

PAGE_SLUGS = {
    "home": "index",
    "projects": "projects",
    "exploring": "exploring-it",
    "beyond": "beyond-coding",
}

PROJECT_SCREENSHOTS = {
    "MatchUp": "MatchUP.webp",
    "StrikeZone": "StrikeZone.webp",
}


def load_translations():
    translations = {}

    for language in LANGUAGES:
        path = ROOT / "translations" / f"{language}.json"
        translations[language] = json.loads(path.read_text(encoding="utf-8"))

    def keys(value):
        if isinstance(value, dict):
            return {key: keys(item) for key, item in value.items()}
        if isinstance(value, list):
            return [keys(item) for item in value]
        return None

    expected = keys(translations["en"])

    for language, translation in translations.items():
        if keys(translation) != expected:
            raise ValueError(
                f"Translation keys in {language}.json do not match en.json"
            )

    return translations


def read_template(name):
    path = ROOT / "templates" / name
    return Template(path.read_text(encoding="utf-8"))


def escape(value):
    return html.escape(str(value), quote=True)


def relative_page(page):
    """Pages in the same language are in the same directory."""
    return PAGE_SLUGS[page] + ".html"


def language_page(current_locale, target_locale, page):
    filename = relative_page(page)

    if current_locale == target_locale:
        return filename

    prefix = "" if current_locale == "en" else "../"
    folder = "" if target_locale == "en" else target_locale + "/"
    return prefix + folder + filename


def render_navigation(translation, current_page):
    labels = translation["navigation"]
    items = []

    for page in PAGE_SLUGS:
        current = ' aria-current="page"' if page == current_page else ""
        href = escape(relative_page(page))
        label = escape(labels[page])
        items.append(f'<a href="{href}"{current}>{label}</a>')

    return "\n".join(items)


def render_languages(locale, page):
    items = []

    for language in LANGUAGES:
        current = ' aria-current="true"' if language == locale else ""
        href = escape(language_page(locale, language, page))
        name = escape(LANGUAGE_NAMES[language])
        items.append(
            f'<a href="{href}" lang="{language}"{current}>{name}</a>'
        )

    return "\n".join(items)


def render_wave(class_name):
    return (
        f'<svg class="{class_name}" viewBox="0 0 1440 180" '
        'preserveAspectRatio="none" aria-hidden="true" focusable="false">'
        '<path fill="currentColor" d="M0 94 C180 35 300 145 510 91 '
        'S850 40 1040 93 1280 135 1440 71 V180 H0Z"/>'
        '<path class="wave-apricot" d="M0 128 C190 75 330 173 540 123 '
        'S900 77 1090 128 1300 157 1440 112 V180 H0Z"/>'
        '</svg>'
    )


def render_home(content, section_nav_label):
    destinations = ("projects", "exploring", "beyond")
    links = []

    if len(content["links"]) != len(destinations):
        raise ValueError("Home must have one link for each portfolio section")

    for destination, item in zip(destinations, content["links"]):
        href = escape(relative_page(destination))
        title = escape(item["title"])
        description = escape(item["description"])

        links.append(
            f'<a class="section-link" href="{href}">'
            f'<span class="section-link-title">{title}</span>'
            f'<span class="section-link-description">{description}</span>'
            '</a>'
        )

    return read_template("home.html").safe_substitute(
        heading=escape(content["heading"]),
        intro=escape(content["intro"]),
        section_nav_label=escape(section_nav_label),
        links="\n".join(links),
        wave=render_wave("home-waves"),
    )


def render_projects(content, asset_prefix):
    cards = []

    for project in content["projects"]:
        name = project["title"]
        title = escape(name)
        description = escape(project["description"])
        filename = PROJECT_SCREENSHOTS.get(name)

        image = ""
        if filename:
            src = escape(f"{asset_prefix}assets/images/{filename}")
            alt = escape(project["imageAlt"])
            image = (
                f'<img class="project-screenshot" '
                f'src="{src}" alt="{alt}">'
            )

        cards.append(
            f'<article class="project-card" data-project-title="{title}">'
            f'{image}'
            f'<h2>{title}</h2>'
            f'<p>{description}</p>'
            '</article>'
        )

    return read_template("projects.html").safe_substitute(
        heading=escape(content["heading"]),
        intro=escape(content["intro"]),
        wave=render_wave("heading-wave"),
        filter_label=escape(content["filterLabel"]),
        filter_placeholder=escape(content["filterPlaceholder"]),
        clear_label=escape(content["clear"]),
        no_results=escape(content["noResults"]),
        projects="\n".join(cards),
    )


def render_text_page(content):
    paragraphs = "\n".join(
        f"<p>{escape(paragraph)}</p>"
        for paragraph in content["paragraphs"]
    )

    return read_template("text.html").safe_substitute(
        heading=escape(content["heading"]),
        paragraphs=paragraphs,
    )


def build():
    translations = load_translations()
    layout = read_template("layout.html")

    for locale, translation in translations.items():
        output_dir = ROOT if locale == "en" else ROOT / locale
        output_dir.mkdir(parents=True, exist_ok=True)
        asset_prefix = "" if locale == "en" else "../"

        for page, slug in PAGE_SLUGS.items():
            content = translation["pages"][page]

            if page == "home":
                page_html = render_home(
                    content,
                    translation["sectionNavigationLabel"],
                )
            elif page == "projects":
                page_html = render_projects(content, asset_prefix)
            else:
                page_html = render_text_page(content)

            rendered = layout.safe_substitute(
                lang=locale,
                title=escape(content["title"]),
                description=escape(content["description"]),
                site_name=escape(translation["siteName"]),
                home_href=escape(relative_page("home")),
                home_label=escape(translation["navigation"]["home"]),
                skip_label=escape(translation["skipLabel"]),
                navigation=render_navigation(translation, page),
                navigation_label=escape(translation["navigationLabel"]),
                language_label=escape(translation["languageLabel"]),
                language_switch=render_languages(locale, page),
                stylesheet=escape(asset_prefix + "assets/css/site.css"),
                script=escape(asset_prefix + "assets/js/projects.js"),
                page_content=page_html,
                github_label=escape(translation["footer"]["github"]),
                privacy_heading=escape(translation["footer"]["privacyHeading"]),
                privacy_text=escape(translation["footer"]["privacyText"]),
            )

            output_path = output_dir / f"{slug}.html"
            output_path.write_text(rendered, encoding="utf-8")

    print(f"Built {len(LANGUAGES) * len(PAGE_SLUGS)} static pages in {ROOT}")


if __name__ == "__main__":
    build()