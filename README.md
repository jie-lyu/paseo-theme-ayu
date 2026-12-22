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

Paseo themes cannot set syntax highlighting or most terminal colors. Code uses the theme chosen under **Syntax** in **Settings > Appearance**, which has no ayu option, and the terminal keeps Paseo's light palette unless you add the [fish snippet](#terminal-colors) below.

## Terminal colors

Optional, for [fish](https://fishshell.com). Add this to `~/.config/fish/config.fish` to give Paseo's terminal the 16 ANSI colors of ayu Light, then open a new terminal:

```fish
# Ayu Light colors for Paseo's terminal. Sent on every prompt because Paseo resets them on reload.
if status is-interactive; and set -q PASEO_TERMINAL_ID
    function __ayu_light_palette --on-event fish_prompt
        set -l colors 000000 f06b6c 6cbf43 e7a100 21a1e2 a176cb 4abc96 c7c7c7 686868 f07171 86b300 eba400 22a4e6 a37acc 4cbf99 d1d1d1
        for i in (seq 16)
            printf '\e]4;%d;#%s\a' (math $i - 1) $colors[$i]
        end
    end
end
```

- It only runs in Paseo's terminal. Other terminals keep their colors.
- After Paseo reloads, the colors return at the next prompt.
- It always sets the light colors, so remove it if you switch to a dark theme.
- Programs that choose their own RGB colors do not change.
- fish shows autosuggestions in `686868`, which is close to the text color. Use `828e9f` instead to make them fainter.

## Development

```bash
npm install
npm run typecheck
paseo plugin install "$PWD"
paseo plugin reload paseo-theme-ayu # after each edit
```

## License

[MIT](LICENSE). The palette is from ayu by Ike Kurghinyan and Konstantin Pschera, also MIT.
