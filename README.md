# Bulk Delete Card UI Upgrade — Runnable Project

Recreation of the uploaded **“BULK DELETE CARD UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Delete UI
Six white category cards with checkboxes and item counts:
- Documents — 12 items
- Photos — 24 items
- Videos — 8 items
- Music — 18 items
- Files — 15 items
- Archive — 5 items

The basic panel has a dark **Delete Selected** button that is disabled until a category is checked.

### Premium Delete UI
- Light lavender-tinted panel with rounded corners and soft shadow.
- Six category cards with pale purple icon tiles.
- Custom checkbox styling and selected-card lift/highlight.
- Purple gradient delete bar appears only when there is a selection.
- Trash icon, dynamic “Delete N Items” label and progress ring.
- Final “All Items Deleted” empty state when all six categories are removed.
- “Restore Demo Items” control to reset the demo.

## Functional behavior
- Basic and Premium selections are independent.
- Check or uncheck any category.
- Delete Selected removes checked category cards from that demo panel.
- Premium delete bar shows selected category count and percentage ring.
- When Premium categories are all removed, the empty state appears.
- Restore Demo Items repopulates the Premium list.

This is a front-end interaction demo. It removes sample cards from the current page only; it does not delete actual files or server data.

## Readable source code transcribed from the video

### HTML (visible premium section)

```html
<div class="card-grid premium-grid">
  <article class="delete-card premium-card">
    <label class="check">
      <input type="checkbox">
    </label>
  </article>
  <!-- More article cards -->
</div>
<button class="premium-delete-bar">
  <div class="trash-circle"></div>
  <div class="delete-copy">
    <strong>
      Delete <b class="count">0</b> Items
    </strong>
    <small>Move selected items to trash</small>
  </div>
  <div class="progress-circle"></div>
</button>
```

### CSS (legible on-screen portions)

```css
.premium-card:has(input:checked) {
  transform: translateY(-3px);
  border-color: #9c70ee;
  background: linear-gradient(105deg, #6631ed, #8b48ee14);
  box-shadow:
    0 12px 28px rgba(113, 56, 237, .13),
    0 0 0 2px rgba(113, 56, 237, .06);
}

.premium-delete-bar {
  background: linear-gradient(105deg, #6631ed, #8b48ee);
}
```

The visible HTML structure, class names, selection styling and gradient colors are preserved. The remaining JavaScript and styling are completed as a runnable front-end recreation based on the interaction shown in the video. This is not a byte-for-byte extraction of the creator's full source.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
bulk-delete-card-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
