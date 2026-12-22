# paseo-theme-ayu

[Ayu](https://github.com/ayu-theme/vscode-ayu) Light as an app theme for [Paseo](https://paseo.sh). The colors come from the VS Code version of ayu.

![Ayu Light in Paseo's appearance settings](assets/ayu-light.png)

## Install

Requires Paseo 0.22.3 or later.

```bash
paseo plugin install github:jie-lyu/paseo-theme-ayu
```

Then select **Ayu Light** in **Settings > Appearance**.

## What it covers

Backgrounds, text, borders, the accent color and the sidebar. Each value in [`index.client.ts`](index.client.ts) names the ayu color it comes from.

Paseo themes cannot set syntax highlighting or most terminal colors. Code uses the theme chosen under **Syntax** in **Settings > Appearance**, which has no ayu option, and the terminal keeps Paseo's light palette.

## Development

```bash
npm install
npm run typecheck
paseo plugin install "$PWD"
paseo plugin reload paseo-theme-ayu # after each edit
```

## License

[MIT](LICENSE). The palette is from ayu by Ike Kurghinyan and Konstantin Pschera, also MIT.
