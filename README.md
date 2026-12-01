# executor-editor

[![node version](https://img.shields.io/node/v/executor-editor.svg)](https://www.npmjs.com/package/executor-editor)
[![npm version](https://badge.fury.io/js/executor-editor.svg)](https://badge.fury.io/js/executor-editor)
[![downloads count](https://img.shields.io/npm/dt/executor-editor.svg)](https://www.npmjs.com/package/executor-editor)
[![size](https://packagephobia.com/badge?p=executor-editor)](https://packagephobia.com/result?p=executor-editor)
[![license](https://img.shields.io/npm/l/executor-editor.svg)](https://piecioshka.mit-license.org)
[![github-ci](https://github.com/piecioshka/executor-editor/actions/workflows/ci.yml/badge.svg)](https://github.com/piecioshka/executor-editor/actions/workflows/ci.yml)

🔨 Display and evaluate your JavaScript code.

## Preview 🎉

<https://piecioshka.github.io/executor-editor/demo/>

![](./screenshots/editor.png)

## Features

- ✅ Embed any programming code
- ✅ Highlight JavaScript syntax
- ✅ Auto-evaluate the JavaScript code
- ✅ Execute code on demand
- ✅ Layout modes: `horizontal`, `vertical`
- ✅ Maximize mode: show the code only
- ✅ Multiple instance on single page
- ✅ Support skins
- ✅ Display errors in red color
- ✅ Written in TypeScript

## Usage

Installation:

```bash
npm install executor-editor
```

1. Add CSS class `executor-editor` to HTML element:

    ```html
    <pre class="executor-editor">
    class Cake {
        toString() {
            return '[Cake]';
        }
    }

    console.log(String(new Cake()));
    </pre>
    ```

2. Add on the bottom of page, example before `</body>`

    ```html
    <link rel="stylesheet" href="/path/to/executor-editor/dist/executor-editor.css"/>
    <link rel="stylesheet" href="/path/to/executor-editor/dist/skins/normal-skin.css"/>

    <script src="/path/to/executor-editor/dist/executor-editor.js"></script>
    <script>ExecutorEditor.setup();</script>
    ```

    One skin is enough: load only the skins you use in `data-skin`. The
    default skin is `normal` (`dist/skins/normal-skin.css`); for
    `data-skin="blue"` load `dist/skins/blue-skin.css`. Each skin only styles
    editors with its own `data-skin`, so loading both is safe when the page
    mixes them.

### Console output

The result panel shows what the code logs with `console.log`, `console.info`,
`console.warn` and `console.error` while it runs synchronously, plus any
thrown error. The console is captured only for that moment and restored right
after, so logs from asynchronous code (`setTimeout`, promises, `await`) and
logs from the rest of the page go to the regular browser console (DevTools).

## API

All settings you can pass by HTML attributes.

### `data-autoevaluate`

* Default: `true`
* Options: `true` | `false`
* Example:

    ```html
    <pre class="executor-editor" data-autoevaluate="false">
        [...]
    </pre>
    ```

### `data-autofocus`

* Default: `true`
* Options: `true` | `false`
* Example:

    ```html
    <pre class="executor-editor" data-autofocus="true">
        [...]
    </pre>
    ```

### `data-skin`

* Default: `normal`
* Options: `normal` | `blue`
* Example:

    ```html
    <pre class="executor-editor" data-skin="blue">
        [...]
    </pre>
    ```

### `data-layout`

* Default: `horizontal`
* Options: `horizontal` | `vertical`
* `horizontal` places the editor next to the result; `vertical` stacks the editor above the result.
* Example:

    ```html
    <pre class="executor-editor" data-layout="vertical">
        [...]
    </pre>
    ```

### `data-maximize`

* Default: `false`
* Options: `true` | `false`
* When `true`, the editor starts maximized: the result panel is hidden and the editor fills the component, useful to present code without running it. Toggle it at runtime with the `Maximize` button.
* Example:

    ```html
    <pre class="executor-editor" data-maximize="true">
        [...]
    </pre>
    ```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the development setup, build and tests.

## Purpose

The project was created for presentation slides, to embed code and quickly execute it.

## License

[The MIT License](https://piecioshka.mit-license.org) @ 2015
