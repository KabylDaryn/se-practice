#!/usr/bin/env python3
"""Build the portfolio's static pages from shared templates and translations."""

import html
import json
from pathlib import Path
from string import Template


ROOT = Path(__file__).resolve().parent
LANGUAGES = ("kk", "ru", "en")
PAGE_SLUGS = {
    "home": "index",
    "projects": "projects",
    "exploring": "exploring-it",
    "beyond": "beyond-coding",
}
LANGUAGE_NAMES = {"kk": "Қазақша", "ru": "Русский", "en": "English"}


def load_translations():
    translations = {}
    for language in LANGUAGES:
        path = ROOT / "translations" / (language + ".json")
        translations[language] = json.loads(path.read_text(encoding="utf-8"))

    reference = translations["en"]

    def keys(value):
        if isinstance(value, dict):
            return {key: keys(item) for key, item in value.items()}
        if isinstance(value, list):
            return [keys(value[0])] if value else []
        return None

    expected = keys(reference)
    for language, translation in translations.items():
        if keys(translation) != expected:
            raise ValueError("Translation keys in %s.json do not match en.json" % language)
    return translations


def read_template(name):
    return Template((ROOT / "templates" / name).read_text(encoding="utf-8"))


def escape(value):
    return html.escape(str(value), quote=True)


def relative_page(locale, page):
    filename = PAGE_SLUGS[page] + ".html"
    return filename if locale == "en" else "../" + filename


def language_page(current_locale, target_locale, page):
    filename = PAGE_SLUGS[page] + ".html"
    if current_locale == target_locale:
        return filename
    if current_locale == "en":
        return target_locale + "/" + filename
    if target_locale == "en":
        return "../" + filename
    return "../" + target_locale + "/" + filename


def render_navigation(locale, translation, current_page):
    labels = translation["navigation"]
    items = []
    for page in ("home", "projects", "exploring", "beyond"):
        current = ' aria-current="page"' if page == current_page else ""
        items.append(
            '<a href="%s"%s>%s</a>'
            % (escape(relative_page(locale, page)), current, escape(labels[page]))
        )
    return "\n".join(items)


def render_languages(locale, page, translation):
    items = []
    for language in LANGUAGES:
        current = ' aria-current="true"' if language == locale else ""
        items.append(
            '<a href="%s" lang="%s"%s>%s</a>'
            % (
                escape(language_page(locale, language, page)),
                language,
                current,
                escape(LANGUAGE_NAMES[language]),
            )
        )
    return "\n".join(items)


def render_wave(class_name):
    return (
        '<svg class="%s" viewBox="0 0 1440 180" preserveAspectRatio="none" '
        'aria-hidden="true" focusable="false">'
        '<path fill="currentColor" d="M0 94 C180 35 300 145 510 91 '
        'S850 40 1040 93 1280 135 1440 71 V180 H0Z"/>'
        '<path class="wave-apricot" d="M0 128 C190 75 330 173 540 123 '
        'S900 77 1090 128 1300 157 1440 112 V180 H0Z"/>'
        "</svg>" % class_name
    )


def render_home(content, locale, section_nav_label):
    links = []
    destinations = ("projects", "exploring", "beyond")
    if len(content["links"]) != len(destinations):
        raise ValueError("Home must have one link for each portfolio section")
    for destination, item in zip(destinations, content["links"]):
        links.append(
            '<a class="section-link" href="%s"><span class="section-link-title">%s</span>'
            '<span class="section-link-description">%s</span></a>'
            % (
                escape(relative_page(locale, destination)),
                escape(item["title"]),
                escape(item["description"]),
            )
        )
    return read_template("home.html").safe_substitute(
        heading=escape(content["heading"]),
        intro=escape(content["intro"]),
        section_nav_label=escape(section_nav_label),
        links="\n".join(links),
        wave=render_wave("home-waves"),
    )


def render_projects(content):
    projects = []
    for project in content["projects"]:
        projects.append(
            '<article class="project-card" data-project-title="%s">'
            "<h2>%s</h2><p>%s</p></article>"
            % (
                escape(project["title"]),
                escape(project["title"]),
                escape(project["description"]),
            )
        )
    return read_template("projects.html").safe_substitute(
        heading=escape(content["heading"]),
        intro=escape(content["intro"]),
        wave=render_wave("heading-wave"),
        filter_label=escape(content["filterLabel"]),
        filter_placeholder=escape(content["filterPlaceholder"]),
        clear_label=escape(content["clear"]),
        no_results=escape(content["noResults"]),
        projects="\n".join(projects),
    )


def render_text_page(content):
    paragraphs = "\n".join(
        "<p>%s</p>" % escape(paragraph) for paragraph in content["paragraphs"]
    )
    return read_template("text.html").safe_substitute(
        heading=escape(content["heading"]),
        paragraphs=paragraphs,
    )


def build():
    translations = load_translations()
    layout = read_template("layout.html")
    renderers = {
        "home": render_home,
        "projects": render_projects,
        "exploring": render_text_page,
        "beyond": render_text_page,
    }

    for locale, translation in translations.items():
        output_dir = ROOT if locale == "en" else ROOT / locale
        output_dir.mkdir(parents=True, exist_ok=True)
        asset_prefix = "" if locale == "en" else "../"

        for page, slug in PAGE_SLUGS.items():
            content = translation["pages"][page]
            page_html = (
                render_home(content, locale, translation["sectionNavigationLabel"])
                if page == "home"
                else renderers[page](content)
            )
            rendered = layout.safe_substitute(
                lang=locale,
                title=escape(content["title"]),
                description=escape(content["description"]),
                site_name=escape(translation["siteName"]),
                home_href=escape(relative_page(locale, "home")),
                home_label=escape(translation["navigation"]["home"]),
                skip_label=escape(translation["skipLabel"]),
                navigation_label=escape(translation["navigationLabel"]),
                navigation=render_navigation(locale, translation, page),
                language_label=escape(translation["languageLabel"]),
                language_switch=render_languages(locale, page, translation),
                stylesheet=escape(asset_prefix + "assets/css/site.css"),
                script=escape(asset_prefix + "assets/js/projects.js"),
                page_content=page_html,
                github_label=escape(translation["footer"]["github"]),
                privacy_heading=escape(translation["footer"]["privacyHeading"]),
                privacy_text=escape(translation["footer"]["privacyText"]),
            )
            (output_dir / (slug + ".html")).write_text(rendered, encoding="utf-8")

    print("Built 12 static pages in %s" % ROOT)


if __name__ == "__main__":
    build()
