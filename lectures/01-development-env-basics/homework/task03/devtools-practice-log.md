# DevTools Practice Log

## Website Used 
I practiced using Chrome DevTools on the website:
**http://example.com/** (example domain for testing).

## Commands/Features Tries

1.**Console Loggins**
```js
console.log("QA DevTools Practice");
```
Result: Printed "QA DevTools Practice" in the console.

2.Get Page Title
```js
document.title
```
Result: "Example Website, Example Website - Example.com"

3.Check Current URL
```js
window.location.href
```
Result: "http://example.com/"

4.Find All Paragraph Elements
```js
document.querySelectorAll("p");
```
Result: Returned a NodeList(3) containing all <p> elements on the page.
Example:
<p>This is an example website that can be used to demonstrate links...</p>

Results
Learned how to print messages in the console.
Verified page title and URL using JavaScript commands.
Located multiple paragraph elements and inspected their content.

How This Helps in Testing
Using console.log is useful for debugging test scripts.
Accessing document.title and window.location helps verify correct navigation.
querySelectorAll helps identify elements for test automation.

![DevTools Screenshot](./devtools-console.png)