# Image Annotation · 图片标注助手

[中文](README.md) | **English**

An editable annotator for explaining screenshots. Use it on its own in the browser, or build it as a Feishu Docs widget. First public release: v0.1.0. Repository: [fukaichgong/image-annotation](https://github.com/fukaichgong/image-annotation).

## Features

Import and switch between multiple images, drag to move and resize from the four corners, add arrows, boxes, text and numbered markers, edit them again later, undo/redo, and export to PNG. Standalone mode uses the current browser's storage; Feishu mode uses the widget host's data. The two are kept clearly separate. This is not a modification of Feishu's native image toolbar.

## Running and checking

You need Node.js 24 and npm; the first install needs access to the npm registry:

    npm ci
    npm start

Open http://127.0.0.1:5173/ (it rebuilds on refresh; no file watcher is started) and test with examples/sample.svg. Standalone mode needs no Feishu account or app identifiers.

    npm run check
    npm run typecheck
    npm test
    npm run build

The static output is in dist/. To preview it, run python3 -m http.server 5173 --directory dist --bind 127.0.0.1, and press Ctrl+C to stop when you are done.

## Feishu mode

Copy app.json.example to app.json, which Git ignores, fill in the appID and blockTypeID you created yourself, then run npm run build:widget. The output is in dist-widget/; its host description files are generated locally following the SDK's offlineWeb schema, without reading the original author's login session. Then install, upload and publish it with Feishu's official developer tools. Without this configuration the build stops with a clear error; the example identifiers cannot be used in production.

The standalone browser editor has been verified. The new Feishu adapter in this public package still needs to be deployed and accepted with your own app configuration. The author's previously published widget passed baseline tests for import, numbering, saving and recovery after refresh, but that does not replace acceptance of the new version. The upload of the new version was not completed because the CLI session had expired. The package does not contain the original author's app identifiers, real documents, screenshots or caches.

## Data and limits

- Original images are saved with the annotations as data URLs and can be large. Standalone mode is limited by localStorage capacity; Feishu mode is limited by host quotas and the network.
- Failed reads and saves show a message, and a failure is never treated as "saved"; a failed read does not automatically overwrite existing content.
- Standalone mode has no cross-device sync, image compression or encryption. Clearing the browser's site data deletes standalone drafts, so export important images as a backup.
- Designed mainly for desktop, with a minimum width of 760px; mobile, large image sets and compatibility across Feishu widgets still need external verification.
- Standalone mode does not upload images or collect analytics; Feishu mode calls the host SDK to save content and is subject to the Feishu platform's privacy and permission rules.

## License and contributing

Original code is licensed under MIT. Dependencies keep their own licenses; see the [third-party notices](THIRD_PARTY_NOTICES.md). The example SVG is an original test image.
See the [contributing guide](CONTRIBUTING.md) (Chinese) and [security notes](SECURITY.md) (Chinese). The author uses the tool daily and confirms that it works; there is no verified data yet on independent external adoption or community maintenance.

The [verification record and items not covered](docs/VERIFICATION.md) (Chinese) are listed separately, so that having a configuration in place is not mistaken for passing cloud CI or host acceptance.

[CI runs](https://github.com/fukaichgong/image-annotation/actions) · [Report an issue](https://github.com/fukaichgong/image-annotation/issues)

## Demo and usage evidence

[Five-step illustrated demo](docs/DEMO.html) (Chinese) · [Original sample image](examples/sample.svg) · [Actual export result](examples/annotation-export.png) · [Author's own usage feedback](docs/USAGE_EVIDENCE.md)

[Releases](https://github.com/fukaichgong/image-annotation/releases) provide a ready-to-use browser ZIP; unzip it and open index.html, or preview it with a local static server. The package keeps the license files and the illustrated demo. For source development, use the npm commands above. A first public release does not mean the tool is already widely adopted.
