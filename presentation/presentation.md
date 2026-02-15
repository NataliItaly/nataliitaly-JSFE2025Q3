# SVG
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

# Inline SVG

## SVG grid

We examine how Scalable Vector Graphics (SVG) represents the positions and sizes of objects within a drawing context, including coordinate system and what a "pixel" measurement means in a scalable context.

For all elements, SVG uses a coordinate system or grid system. That is, the **top left corner of the document is considered to be the point (0,0), or point of origin**. Positions are then measured in pixels from the top left corner, with the positive x direction being to the right, and the positive y direction being to the bottom.

