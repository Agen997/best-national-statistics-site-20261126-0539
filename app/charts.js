// Charts for Indonesia in Numbers — hand-drawn HTML bar and column charts.
// No libraries, no canvas tricks: plain DOM so every chart is readable text too.

export function fmt(n, decimals = 1) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function hbars(rows, maxValue, valueLabel) {
  // rows: [{label, value, cls?}] — horizontal bars, widest bar = maxValue.
  return `<div class="bars" role="img" aria-label="Bar chart">${rows
    .map(
      (r) =>
        `<div class="bar-row"><span class="lbl">${r.label}</span>` +
        `<span class="bar-track"><span class="bar-fill ${r.cls || ""}" style="display:block;width:${Math.max(
          2,
          (r.value / maxValue) * 100,
        ).toFixed(1)}%"></span></span>` +
        `<span class="val">${valueLabel(r.value)}</span></div>`,
    )
    .join("")}</div>`;
}

export function columns(rows, valueLabel, opts = {}) {
  // rows: [{label, value, cls?}] — vertical columns, tallest = maxValue.
  const max = opts.max || Math.max(...rows.map((r) => r.value));
  return `<div class="cols" role="img" aria-label="Column chart">${rows
    .map(
      (r) =>
        `<div class="col"><span class="cval">${valueLabel(r.value)}</span>` +
        `<span class="cbar ${r.cls || ""}" style="height:${Math.max(3, (r.value / max) * 140).toFixed(1)}px"></span>` +
        `<span class="clab">${r.label}</span></div>`,
    )
    .join("")}</div>`;
}

export function shareBars(rows) {
  // rows: [{label, value}] where value is a percent share summing near 100.
  return hbars(rows, 100, (v) => fmt(v, 1) + "%");
}
