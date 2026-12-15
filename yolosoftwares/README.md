# Yolo Softwares - newsletter / footer screen

A static recreation of the footer artboard from the Paper file (`Scratchpad` →
artboard `CE-0`, 1728 × 1067), rebranded to Yolo Softwares.

The layout was not redesigned. Every position, size and type value was read out
of the Paper document (node tree, exported JSX, computed styles) and the browser
render was diffed against Paper's own 1× PNG export. The `arte*` wordmark and the
periwinkle/cream palette were then replaced with the "You Only Launch Once" mark
and its blue.

## Files

| file | what it is |
| --- | --- |
| `index.html` | markup, inline arrow SVGs, the logo |
| `styles.css` | grid, type, colour, breakpoints |
| `main.js` | newsletter form validation + submit |
| `logo.png` | die-cut logo, 1157 × 1017, transparent outside the sticker |
| `favicon.png` | 128 × 128 sticker on the brand blue |
| `team.html` | team screen, linked from the footer nav of `index.html` |
| `team.css` | team screen styles, same blue token and logo as the home page |
| `team.js` | pointer drift for the light behind the trio |
| `team.png` | the supplied three-person cutout, 1579 × 996, transparent |

No build step, no dependencies, no framework.

## Run

```sh
cd /Users/prathameshbhujbal/Downloads/project/yolosoftwares
python3 -m http.server 4317
# → http://localhost:4317/
```

Opening `index.html` directly also works; serve it if you want the font
requests and the form to behave exactly as they do in production.

## Design values

| token | value |
| --- | --- |
| blue | `#0040FA` - sampled from the logo's flat ink |
| ink | `#FFFFFF` |
| grid | `5fr 6fr 60px` / rows `auto 1fr` |
| max width | `1600px` |
| padding | `64px` inline, `114px` top, `24px` bottom |
| gaps | `24px` column, `48px` row |
| heading | 56px / 0.9 / 500, lowercase, `system-ui` |
| labels | 16px / 23px line box, Poppins 500, uppercase |
| logo | max `720px` wide, centred in the full 1472px content width |

## Team page

`team.html` is the companion screen. It uses the same `#0040FA` field, the same
logo image (no typed brand name anywhere) and the Poppins labels as the home page.
The footer link `TEAM` on the home page points to it.

The supplied trio file already has a clean alpha channel, so it is used as-is.
Light and motion (soft white/blue radial glow, a slow conic sweep, two crossing
beams and a fine grain) sit in `.portrait-glow` inside the figure, masked to the
trio. The rest of the page stays flat blue. All motion stops under
`prefers-reduced-motion`.

Navigation sits at the top of this page as one aligned row. The caption at the
bottom of the portrait reads "the crew / pune".

## The logo

The supplied file is a screenshot of the sticker on a transparency checkerboard,
saved as plain RGB - so it has a baked-in 30px grey checker and no alpha channel.
Using it as-is paints a grey grid over the blue field, and dropping it straight
onto `#0040FA` makes its blue ring disappear into the background.

So `logo.png` here is a **die-cut**, rebuilt from the artwork itself:

1. isolate the blue ink (`b − r > 90`, median-filtered);
2. grow it 40px to trace the sticker's own white rim, then close the contour;
3. flood-fill the outside and keep everything it cannot reach - that gives a
   solid silhouette with no soft shadow and no halo;
4. flatten every non-blue pixel inside the silhouette to pure white, which
   removes the checkerboard residue;
5. feather the edge by 0.7px.

The result is a uniform 42px white rim on all four sides, the blue ring readable
against the page, and no shadow. It is rendered flat.

## Breakpoints

- **≥ 1280** - the artboard layout, verbatim.
- **768 – 1279** - nav moves under the sign-up, gutter drops to 40, 80px top,
  logo caps at 560px.
- **≤ 767** - single column, links go two-up, 48px top and 32px row gaps so the
  whole screen still fits without scrolling.

Verified: no horizontal overflow at 320, 360, 375, 390, 414, 430, 768, 900, 1024,
1279, 1280, 1440, 1728 and 2560 wide. The screen fits the viewport exactly at
390 × 844 and 430 × 932; viewports under ~780px tall scroll rather than shrink
the logo further.

## Copy

The footer nav now reads `OUR SALADS`, `WHO WE ARE`, `STOCKISTS`, `WHY US`,
`CONTACT`, `TEAM`. `SHOP` was removed and `TEAM` links to `team.html`.

The address reads `PUNE / MAHARASHTRA / INDIA`. The other nav items still point
to `#` because those pages do not exist yet.

## Not wired

`main.js` keeps the address in the browser only. Set `ENDPOINT` to a Mailchimp
/ Buttondown / serverless URL and the existing `fetch` takes over, including
the error state.

## Accessibility

White `#FFFFFF` on the brand blue `#0040FA` is **6.74:1** - passes WCAG AA for
all text sizes, including the 16px labels. The blue is a very saturated
full-page fill; it is the logo's own colour, but it is loud.
