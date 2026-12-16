# Notes vs. Computed Value Discrepancies

All numeric answers in the app are computed dynamically using the pure TypeScript statistics engine (`src/lib/stats/*`) without intermediate rounding. Minor rounding differences between the source notes (`docs/notes/MCA11_notes.tex`) and exact unrounded computation are documented below:

1. **Example 1.1 — Karl Pearson's Skewness ($S_k$)** (`docs/notes/MCA11_notes.tex`, lines 317–328):
   - Notes printed: $M_o = 34.17$, $\sigma = 12.96$, $S_k = \frac{31 - 34.17}{12.96} = -0.245$.
   - Exact computed: $M_o = 34.1667$, $\sigma = 12.9615$, $S_k = -0.2443$.
   - Difference: $0.0007$ (due to 2-decimal intermediate rounding of $M_o$ and $\sigma$ in the notes).

2. **Example 5.1 — Binomial Distribution $P(X \le 1)$** (`docs/notes/MCA11_notes.tex`, line 763):
   - Notes printed: $0.5905 + 0.3281 = 0.9186$.
   - Exact computed: $0.9^5 + 5(0.1)(0.9)^4 = 0.59049 + 0.32805 = 0.91854$.
   - Difference: $0.00006$ (due to 4-decimal intermediate rounding of $P(X=0)$ and $P(X=1)$ in the notes).

3. **Example 5.2 — Poisson Distribution** (`docs/notes/MCA11_notes.tex`, lines 767–770):
   - Notes printed: $e^{-3} = 0.0498$, $P(X \ge 2) = 0.8008$.
   - Exact computed: $e^{-3} = 0.049787$, $P(X \ge 2) = 1 - 4e^{-3} = 0.80085$.
   - Difference: $0.00005$ (due to 4-decimal table rounding of $e^{-3}$ in the notes).
