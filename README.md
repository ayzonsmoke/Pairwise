# Pairwise

[![Open Pairwise in your browser — a molecular model of ammonia with its lone pair](./pairwise-1800.webp)](https://ayzonsmoke.github.io/Pairwise/)

**[Open Pairwise in your browser](https://ayzonsmoke.github.io/Pairwise/)** · [Download for offline use](https://github.com/ayzonsmoke/Pairwise/releases/download/v1.0.0/Pairwise.html)

I struggled with this topic for AQA A level Chemistry that is the reason I made this

Pairwise is an interactive revision tool for molecular shapes, lone pairs and bond angles. Open **index.html** in any modern browser. It runs offline with no build step or account.

## Try it

- **Builder** shows only the formula. Choose the central atom, then tap around it to add bonds or lone pairs. Drag to adjust, tap with a different tool to change a bond, or clear to restart. Tap the formula to choose another molecule or ion.
- **Quiz** mixes shape, angle, diagram, electron arrangement and pair-count questions. Questions keep coming from 38 species, with extra weight on the guide examples. The streak tracks consecutive first-try successes in the current session.
- **Shape guide** lets you vary bonding regions and lone pairs. Try methane, ammonia and water in sequence, keeping four regions in total. Watch how the bond angle changes.

The sun or moon button switches themes. Pairwise follows your device setting until you choose a theme, then remembers it where browser storage is available.

## Review and reference

After an incorrect attempt, compare your drawing with an equivalent answer and review individual corrections. Try again keeps your work editable. The periodic table opens from the side. Zoom with + or −, use Fit to reset, and close with × or Escape. The supplied image follows the historical layout in the [AQA sample data booklet](https://filestore.aqa.org.uk/resources/chemistry/AQA-7405-SDB.PDF#page=2). It ends at element 111 and its note on later elements is outdated. Keep periodic-table.png with the source files.

## Chemistry conventions

The checker recognises rotated and reflected versions of standard projections with a tolerance for hand drawing. Drawings snap to 5° increments. Unusual perspective views can still fall outside the supported projections. Only lone pairs on the central atom are drawn. For shape prediction each multiple bond occupies one region. The double bonds in sulfur oxides are simplified drawings.

Angles are idealised or approximate. Opposite bonds may also form 180° angles. The final two six-region combinations are abstract AXE models, where A represents the centre, X a bonded atom and E a lone pair. They appear only in the guide.

Based on [AQA A-level Chemistry 7405, section 3.1.3.5](https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/subject-content/physical-chemistry). Independent revision project. The questions are original practice prompts.

## Development

GitHub Pages serves the root of the main branch. Keep index.html, all five JavaScript files, style.css, the periodic table and both WebP banners together. To run the optional browser checks with Chrome installed, install playwright-core locally and run `node test.cjs`.
