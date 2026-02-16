# SVG: Modes, Coordinates, Basic Shapes, Accessibility, Animations
### SVG stands for Scalable Vector Graphics
**is an XML-based markup language for describing two-dimensional based vector graphics.**
*A markup language uses tags to describe data.*
What does "XML-based markup language" mean?

XML (Extensible Markup Language) is a standard for encoding documents in a format that is both human-readable and machine-readable. It defines rules for structuring data, but it doesn't prescribe how that data should be presented (that's up to the application or user). The key here is that XML allows you to create your own custom tags to define data. This makes it extensible—you can add new elements as needed.

When something is described as XML-based, it means that the data or content follows the XML structure and syntax, which includes:

Tags: Pieces of data are enclosed in tags (e.g., <tag>content</tag>).

Attributes: Tags can also have attributes to provide additional information (e.g., <shape type="circle">).

Hierarchical Structure: The content can be nested within other tags to create a tree structure, making it easier to represent complex data.

In the context of SVG:

SVG (Scalable Vector Graphics) is an XML-based markup language for describing two-dimensional vector graphics. This means that SVG uses XML to describe shapes, lines, colors, and other graphical elements. It allows you to define these elements using simple text-based tags, such as:

<circle>, <rect>, <path>, etc., for creating basic shapes.

Attributes such as width, height, cx, cy, fill, etc., to control the size, position, and appearance of the elements.

Why XML-based?

The use of XML in SVG allows for several key advantages:

**Text-based: Because it's text, it can be easily generated, edited, and read by both humans and computers.**

**Scalable: Being a vector format, SVG graphics can scale without losing quality.**

**Accessible: Since SVG is based on text, it can be searched, indexed, and interacted with programmatically, which is a huge benefit for accessibility.**

**Interactivity and Animations: You can modify SVG elements dynamically with JavaScript, making it suitable for web-based animations and interactive graphics.**

###### SVG has been developed by the World Wide Web Consortium (W3C) since 1999.


But SVG can actually be used in several different ways. Let’s go through them clearly and explain when to use each one.

###### 1️⃣ SVG in <img> tag
<img src="icon.svg" alt="User icon">

✅ Pros
Simple
Cached by browser
Clean HTML

❌ Cons
You cannot style internal paths
You cannot animate inner elements with CSS
Treated like a normal image

👉 Best for:
Static logos
Decorative images

###### 3️⃣ SVG as CSS background
.button {
  background-image: url("icon.svg");
}

✅ Pros
Good for UI icons
Easy for backgrounds

❌ Cons
No access to internal elements
Purely decorative

👉 Best for:
Background graphics
Small UI icons

###### 4️⃣ SVG as <object>
<object data="icon.svg" type="image/svg+xml"></object>

✅ Pros
Separate document
Can contain scripts
Interactive

❌ Cons
More complex
Harder communication with main page

👉 Used when:
SVG is like a mini application

###### 5️⃣ SVG as <iframe>
<iframe src="icon.svg"></iframe>

Similar to <object>, but acts like a separate webpage.
Rarely needed.

###### 6️⃣ SVG inside <embed>
<embed src="icon.svg" type="image/svg+xml">
Older method. Less common now.

###### 7️⃣ SVG as Data URL
You can embed SVG directly in CSS or HTML:
background-image: url("data:image/svg+xml,<svg ...>");

Used for:
Small icons
Avoiding extra HTTP requests

###### 2️⃣ Inline SVG (inside HTML)
✅ Pros
You can style parts with CSS
You can animate shapes
You can modify with JavaScript
Full control

❌ Cons
Adds more HTML to your page
Not cached separately

👉 Best for:
Icons that need styling
Animations
Interactive graphics

🎯 When to Choose What?
Use case	Best method
Simple static image	<img>
Need to style colors with CSS	Inline SVG
Need animation or interaction	Inline SVG
Background icon	CSS background
Complex standalone graphic app	<object>

###### ⚡ Important Difference
`<img src="icon.svg">`
**The browser treats SVG like a picture (like PNG).**

Inline <svg>
**The browser treats SVG like part of the DOM — you can select <path> and style it.**

🚀 Practical Rule

If you need control → inline
If you just need display → <img>

# Inline SVG
<svg> behaves like a normal HTML element (similar to a <div>)

## SVG attributes

- xmlns="http://www.w3.org/2000/svg"
- width / height
- viewbox

## xmlns="http://www.w3.org/2000/svg"

**XMLNS - stands for XML Namespace**
*Not all SVGs need xmlns="http://www.w3.org/2000/svg" — it depends on where and how the SVG is used.*
✅ When xmlns is required

- 1️⃣ Used as a standalone file (.svg)
If you create a file like:

<!-- file: icon.svg -->
```<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="60" />
</svg>```

The xmlns is required because XML needs to know which namespace the elements belong to.
Without it, the SVG may not render correctly.

- 2️⃣ Embedded in XHTML (not regular HTML)
❌ When xmlns is NOT required
If the SVG is inline inside a normal HTML5 document:

```<!DOCTYPE html>
<html>
<body>
  <svg width="200" height="200">
    <circle cx="50" cy="50" r="60" />
  </svg>
</body>
</html>
```

**Because in HTML5, the browser automatically places <svg> elements in the correct SVG namespace.**

🔎 Why it exists
**xmlns="http://www.w3.org/2000/svg" defines the XML namespace for SVG elements.**
It tells parsers: “These tags belong to the SVG specification.”

## SVG grid

We examine how Scalable Vector Graphics (SVG) represents the positions and sizes of objects within a drawing context, including coordinate system and what a "pixel" measurement means in a scalable context.

For all elements, SVG uses a coordinate system or grid system. That is, the **top left corner of the document is considered to be the point (0,0), or point of origin**. Positions are then measured in pixels from the top left corner, with the positive x direction being to the right, and the positive y direction being to the bottom.

![SVG grid](./assets/images/grid-coords.png)

The width and height of the SVG image is defined with the width and height attributes

## Width and Height
If width or height equal or less to 0 the element will NOT be displayed

## Viewbox
###### How does viewBox differ from width/height?
**width and height set the size of the viewport in CSS pixels, while viewBox determines which** **portion of the canvas is displayed and how it is scaled to fit the viewport.**

1️⃣ What viewBox really is
Think of viewBox as a window or camera that looks at your SVG drawing.
Your SVG shapes live in “user space” — basically a coordinate system where you place things (x, y positions).

The viewBox defines which part of this space you are looking at and how it fits into the actual SVG element on the page.

![Viewbox](./assets/images/viewbox2.png)

Where:
min-x	X coordinate of the top-left corner of the viewBox
min-y	Y coordinate of the top-left corner of the viewBox
width	Width of the rectangle in user coordinates - in **user units abstract units**
height	Height of the rectangle in user coordinates - in **user units abstract units**

![Viewbox](./assets/images/viewbox3.png)


2️⃣ Analogy: Map and window
You have a big map of a city (your drawing coordinates).
You put a window over the map (the viewBox).
The window shows only part of the map.
Then you resize the window to fit a frame on your wall (the <svg> element on the page).

![Viewbox](./assets/images/viewbox3.png)

**The viewBox controls what portion of the drawing you see.**
**The width and height of <svg> control how big the window appears on the page.**

4️⃣ Changing the viewBox “moves the camera”

![Viewbox](./assets/images/viewbox4.png)


6️⃣ Practical way to think about it
viewBox = coordinate system of your drawing + window to see it
<svg width/height> = actual size of SVG on the page
Together → SVG content scales automatically

![Viewbox](./assets/images/viewbox5.png)

7️⃣ Small tip for beginners
Always define viewBox in SVG exports (like Figma does).
It lets your SVG scale nicely on any screen.
Without viewBox, resizing your SVG may crop or stretch the drawing.

![Viewbox](./assets/images/viewbox6.png)


## Aspect Ratio

**What is the role of preserveAspectRatio?**
**It controls how the viewBox content aligns within the viewport when the aspect ratios differ,** **allowing you to stretch, meet, or slice the image as needed.**

## Inside svg tag
SVG has several methods for drawing paths, rectangles, circles, polygons, text, and much more.

SVG Shapes
SVG has some predefined shape elements that can be used by developers:

Rectangle <rect>
Circle <circle>
Ellipse <ellipse>
Line <line>
Polyline <polyline>
Polygon <polygon>
Path <path>

### Rect

- width	Required. The width of the rectangle
- height	Required. The height of the rectangle
- x	The x-position for the top-left corner of the rectangle
- y	The y-position for the top-left corner of the rectangle
- rx	The x radius of the corners of the rectangle (used to round the corners). Default is 0
- ry	The y radius of the corners of the rectangle (used to round the corners). Default is 0


### Circle
- r	Required. The radius of the circle
- cx	The x-axis center of the circle. Default is 0
- cy	The y-axis center of the circle. Default is 0

### Ellipse
- rx	Required. The x radius of the ellipse
- ry	Required. The y radius of the ellipse
- cx	The x-axis center of the ellipse. Default is 0
- cy	The y-axis center of the ellipse. Default is 0

### Line
- x1	The start of the line on the x-axis
- y1	The start of the line on the y-axis
- x2	The end of the line on the x-axis
- y2	The end of the line on the y-axis

### Polyline
- points	Required. The list of points of the polyline. Each point must contain an x coordinate and a y coordinate

### Polygon
-points	Required. The list of points of the polygon. Each point must contain an x coordinate and a y coordinate

### Path
-d	Required. A set of commands which define the path.
The following commands are available for path data:

  - M = moveto (move from one point to another point)
  - L = lineto (create a line)
  - H = horizontal lineto (create a horizontal line)
  - V = vertical lineto (create a vertical line)
  - C = curveto (create a curve)
  - S = smooth curveto (create a smooth curve)
  - Q = quadratic Bézier curve (create a quadratic Bézier curve)
  - T = smooth quadratic Bézier curveto (create a smooth quadratic Bézier curve)
  - A = elliptical Arc (create a elliptical arc)
  - Z = closepath (close the path)
*Note: All of the commands above can also be expressed in lower case. Upper case means absolutely positioned, lower case means relatively positioned.*

### Text
- x	The x position of the start of the text. Default is 0
- y	The y position of the start of the text. Default is 0
- dx	The horizontal shift position for text (from previous text position)
- dy	The vertical shift position for text (from previous text position)
- rotate	The rotation (in degrees) applied to each letter of text
- textLength	The width that the text must fit in
- lengthAdjust	How the text should be compressed or stretched to fit the width defined by the textLength attribute

### Image
- width	Required. The width of the image
- height	Required. The height of the image
- href	Required. The URL of the image
- x	The x-position for the top-left corner of the image
- y	The y-position for the top-left corner of the image

### Marker
- id	The unique id for the marker
- markerHeight	The height of the marker. Default is 3
- markerWidth	The width of the marker. Default is 3
- refX	The x position where the marker connects with the vertex. Default is 0
- refY	The y position where the marker connects with the vertex. Default is 0
- orient	The orientation of the marker relative to the shape it is attached to. Can be "auto", "auto-start-reverse" or an angle. Default is 0


## Fill
- *fill* - sets the color of the inside of an element
- *fill-opacity* - sets the opacity of the color inside an element
- *fill-rule* - sets the algorithm used to determine the inside part of the shape

## Stroke
- *stroke* - sets the color of the line around an element
- *stroke-width* - sets the width of the line around an element
- *stroke-opacity* - sets the opacity of the line around an element
- *stroke-linecap* - sets the shape of the end-lines for a line or open path
- *stroke-dasharray* - sets the line to show as a dashed line
- *stroke-linejoin* - sets the shape of the corners where two lines meet

```<svg width="600" height="230" xmlns="http://www.w3.org/2000/svg">
            <polygon points="55,25 10,190 110,190" fill="lime" stroke="green" stroke-width="16" stroke-opacity="0.8" stroke-dasharray="10,5" stroke-linejoin="round" />
            <rect width="150" height="100" x="140" y="50" fill="yellow" stroke="orangered" stroke-width="10" stroke-dasharray="20,10,5,5,5,10" stroke-linejoin="miter" />
            <circle r="45" cx="350" cy="100" fill="pink" stroke="blue" stroke-width="4" />
          </svg>
```


## SVG Accessibility
[Accessibility Features of SVG](https://www.w3.org/TR/2000/NOTE-SVG-access-20000807/)

###### Description
🔎 What is <desc> in SVG?
The <desc> element provides a longer textual description of an SVG graphic.
It is primarily used by screen readers and other assistive technologies.
It does not visually display on the page.

🎯 Purpose of <desc>
- Explains the meaning of the graphic
- Describes complex charts, diagrams, or illustrations
- Provides context that may not be obvious from the image alone
- Improves accessibility for blind and visually impaired users

Think of it like:
alt text → short alternative
<desc> → detailed explanation

♿ How Screen Readers Use <desc>
Screen readers announce <title> first.
If available and referenced, <desc> is read afterward.
If not referenced via ARIA, support may vary across browsers and screen readers.

For reliable accessibility:
aria-labelledby="title desc"

📊 When Should You Use <desc>?

Use it for:
- Data visualizations (charts, graphs)
- Infographics
- Maps
- Diagrams
- Complex illustrations

You may not need it for:

Purely decorative SVGs
(In that case use aria-hidden="true")

⚠️ Important Notes
**<desc> must be placed inside <svg>.**
It should ideally **come before graphical elements.**
*It does not replace proper ARIA usage.*

Keep it meaningful — don’t just repeat the title.

🏁 Best Practice Pattern for Inline SVG
🎤 Slide-Friendly Summary

**The <desc> element provides a detailed, non-visible description of SVG content for assistive technologies.**
It enhances accessibility, especially for complex graphics, and should be used together with <title> and proper ARIA attributes.

###### Plain Text
- Visually rendered
- Part of the SVG DOM
- Potentially exposed to assistive technologies

2️⃣ Is <text> Accessible?
✅ Yes — but with conditions.

If the SVG:
- Is inline (not <img src="...">)
- Is not aria-hidden
- Does not have role="presentation" or role="none"

Then screen readers generally:
- Treat <text> like normal document text
- Read it in DOM order

So in simple cases:
A screen reader will usually announce: “Download”

3️⃣ Important Behavior Differences
🧠 Case A: SVG without ARIA role

**If no role is defined:**
- Some screen readers treat the SVG as a group
- Text nodes are read as content
- It behaves similarly to a <div> containing text

**Case B: SVG with role="img"**
- Now the SVG becomes an image role.
- In this case:
- Screen readers may ignore internal <text>
- They expect a <title> or ARIA label instead
- The internal text might not be announced
- This is a common accessibility mistake.

4️⃣ Plain Text vs <title> vs <desc>
Element	Visible?	Read by screen readers?	Purpose
<text>	✅ Yes	Usually	Visual text
<title>	❌ No	Yes	Short accessible name
<desc>	❌ No	Yes	Detailed description

Important distinction:
- <text> is content
- <title> and <desc> provide accessible metadata

5️⃣ Common Pitfalls
❌ Using <text> as the only label for an icon
If role="img" is present, assistive tech may not read “Close”.

Better:
❌ Converting real text to paths
<path d="..."> <!-- letters converted to shapes -->

Now:
- It is no longer text
- Screen readers cannot read it
- It becomes purely graphical
- This is very common in exported design files.

6️⃣ When Is Plain SVG Text Enough?
Plain <text> is usually fine when:
- The SVG is part of a larger document
- It acts like regular layout content
- It does NOT use role="img"

Example: Data labels inside a chart.
Here the label “Q1” will typically be read.

7️⃣ Key Accessibility Insight

Think of it this way:
<text> is document content.
<title> and <desc> define the accessible name and description of the SVG element itself.

Once you assign role="img", the SVG stops behaving like a container and starts behaving like a single image object.

🎤 Slide-Friendly Summary
**Plain <text> inside inline SVG is accessible when the SVG behaves like document content.**
**However, when the SVG has role="img", internal text may not be announced.**
**For icons and standalone graphics, always use <title> or ARIA labeling instead of relying on visible SVG text.**

###### Linking and navigation
When covering SVG accessibility and structure, linking and navigation inside <svg> is an important topic — because SVG is not just graphics, it’s part of the DOM and can be interactive.

Here’s a clear, presentation-ready explanation.

🔗 Linking and Navigation in <svg>

SVG supports hyperlinks and interactive navigation similar to HTML — but with some accessibility considerations.

1️⃣ The <a> Element in SVG

SVG has its own <a> element (in the SVG namespace), used to create links.

This makes the rectangle clickable.

Important:

In modern HTML5, use href

xlink:href is obsolete

2️⃣ Accessibility of SVG Links

When SVG is inline, links behave like normal HTML links:

They are focusable

They appear in the tab order

Screen readers announce them as links

But only if:

The SVG is inline (not <img src="...">)

The link has accessible text (via <title>, <text>, or ARIA)

3️⃣ Providing an Accessible Name

SVG links must have an accessible name.

✅ Good Example

Screen reader:

“Go to homepage, link”

⚠️ Problem Example (No Label)

Screen reader may announce:

“Link”
(with no context)

4️⃣ Keyboard Navigation

SVG links:

Are keyboard-focusable by default

Can be activated with Enter

Follow normal browser navigation behavior

If you create custom interactivity (e.g., click handlers on <g>):

<g onclick="...">


Then you must add:

tabindex="0"
role="button"


And handle:

keydown events

Focus styling

Otherwise, it is not keyboard accessible.

5️⃣ Internal Navigation (Fragment Links)

SVG supports fragment navigation just like HTML:

<a href="#section1">


You can link to:

IDs inside the same document

Anchors outside the SVG

Example:

This scrolls to an element with:

<div id="details">

6️⃣ SVG as Navigation UI (Icons, Maps, Charts)

Common use cases:

🗺 Interactive maps

Each region wrapped in <a>

📊 Interactive charts

Bars linking to detailed pages

🎛 Icon-based navigation

Icons acting as links

In all these cases:

Use <title> inside each <a>

Ensure focus states are visible

Avoid converting text to paths

7️⃣ Differences: Inline SVG vs <img>
Inline SVG

Links work

Fully interactive

Part of DOM

<img src="image.svg">

Links inside SVG do NOT work

Treated as a single image

No internal keyboard navigation

This is a key slide-worthy distinction.

8️⃣ Focus Order & Reading Order

SVG follows DOM order, not visual position.

So if elements are visually rearranged with coordinates, but DOM order is different:

Tab order follows DOM

Screen reader reading order follows DOM

Best practice:

Write SVG elements in logical reading order

Don’t rely on visual positioning alone

⚠️ Common Accessibility Mistakes

Clickable <g> without keyboard support

No accessible name for links

Using pointer-events to fake interactivity

Removing focus outlines without replacement

🎤 Slide-Friendly Summary

You could summarize like this:

Inline SVG supports real hyperlinks using the <a> element.
Links are keyboard-accessible and exposed to assistive technologies — but only when properly labeled.
Always provide an accessible name and maintain logical DOM order.
