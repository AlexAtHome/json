# AI Development Guidance

## Project summary

This is a simple web page for formatting (pretty-printing) JSON objects or XML documents. The user enters an unformatted input and, assuming it's valid, the app outputs the same JSON object or XML document, but formatted. The user can choose what type of indentation to use, the indent sizes, whether the app should decrypt the input from base64 before transforming or encode the output into base64.

## Architecture

If the user inserts invalid JSON or XML, instead we should give an empty output and display a message on the bottom of the screen.

If the user inserts an empty string or string full of whitespaces, we should treat it as an empty string and display nothing.

## Code changes

Any changes to the codebase MUST BE explicitly requested by the user. Any implicit request MUST BE regarded as a simple question. Change _suggestions_ are welcome, but they MUST NOT be made by the AI assistant without the human's approval.

- Never make any changes to the codebase, unless prompted by human
- Never run any programs, applications, or scripts, unless prompted by human
- Never install or update any NPM dependencies, unless prompted by human
- Never install any other programs, even if prompted
- Never interact with Git, Jujutsu, or any other VCS, even if prompted
