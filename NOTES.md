❓ 1920px (max-width)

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

# JSON TEMPLATES -------->

🎨 portfolio.json ---->
{
"archive": false,
"id": "",
"title": "",
"description": "",
"background": "",
"color": "",
"border": true,
"borderColor": "",
"items": [
{
"on": true,
"id": "",
"src": "",
"video": "",
"title": "",
"caption": "",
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

-
-
-

# CHEATSHEET -------->

@media /* touch is active */ (pointer: coarse) {
}

<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<a href="link" data-astro-prefetch>
    -> It preloads the page on :hover.

|----> CLIENTROUTER
data-astro-reload
-> It leaves the link alone
<element transition:name="name">
-> It loads the element with the same name only once visiting the website.
<element transition:persist>
-> It leaves the element loaded during navigation.

|----> RANDOMIZED ID
const randomid = Math.random().toString(36).substring(2, 10);

|----> RANDOMIZED ID SELECTOR
element[id]
element[id^="Prefix-"]

|----> CUSTOM PLAY BUTTON
<label class="play" data-cursor="pointer">
<input
        class="toggle"
        type="checkbox"
        onchange="
            const video = this.closest('.videoWrap').querySelector('video.video');
            this.checked ? video.play() : video.pause();
            "
    />
<div class="icon" />
</label>
