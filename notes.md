# @MEDIA QUERIES -------->

@media /* mobile */ (width <= 768px) {
}

@media /* desktop */ (width > 768px) {
}

@media /* tablet */ (width > 1024px) {
}

@media /* notebook */ (width > 1440px) {
}

@media /* tv, big screen */ (width > 1920px) {
}

-
-
-

# CHEATSHEET -------->

@media /* touch is active */ (pointer: coarse) {
}

<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<a href="link" data-astro-prefetch>
    -> It preloads the page on :hover.

<element transition:name="name">
    -> It loads the element with the same name only once visiting the website.

<element transition:persist>
    -> It leaves the element loaded during navigation.

-
-
-

# JSON TEMPLATES -------->

🎨 portfolio.json ---->
{
"on": true,
"id": "",
"title": "",
"description": "",
"background": "",
"color": "",
"border": true,
"borderColor": "",
"columns": 3,
"items": [
{
"on": true,
"type": "image",
"id": "",
"src": "",
"title": "",
"subtitle": "",
"description": "",
"alt": "",
"width": 0,
"height": 0,
"pixelated": true,
"year": 2026,
"cta": "",
"href": ""
}
]
}

🔗 button.json ---->
{
"title": "",
"href": "",
"src": ""
}
