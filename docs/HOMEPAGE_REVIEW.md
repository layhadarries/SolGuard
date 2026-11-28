# Original homepage integration

The original “Your intent. Verified.” homepage is available at `/home`.
The existing transaction workspace stays at `/`; its backend and security flow are unchanged.
The homepage preserves its original design, with stable example-card geometry and a short shared color transition.

## Navigation and theme review

- Check that **Try SolGuard**, **Launch app**, and **Try the Devnet app** open the updated transaction workspace from the same deployment, rather than an older externally hosted version. The links use `/` and do not hard-code a Render URL.
- Check that the homepage dark-mode switch matches the web app in colours, state and user experience. Both pages use the same `ThemeSwitch` component and `solguard_theme` preference. The selected theme persists in both directions. Color transitions respect reduced-motion preferences, and the illustrative transaction reserves its layout so text does not shift.
- After deploying the new commit, repeat these checks on the actual hosted URL. A source push alone does not update a deployment configured for manual releases.

The `apps/web/tests/browser-home.cjs` regression checks desktop/mobile homepage controls, same-origin workspace navigation, current workspace tabs and logo, and persistence of the selected theme. The existing wallet/security browser suite is unchanged.
