# Original homepage integration

The original “Your intent. Verified.” homepage is available at `/home`.
The existing transaction workspace stays at `/`; its backend and security flow are unchanged.
The later reserved-height example layout and extended theme transitions are not included.

## Navigation and theme review

- Check that **Try SolGuard**, **Launch app**, and **Try the Devnet app** open the updated transaction workspace from the same deployment, rather than an older externally hosted version. The links use `/` and do not hard-code a Render URL.
- Check that the homepage dark-mode switch matches the web app in colours, state and user experience. Both pages use the `solguard_theme` preference, and selecting a theme on the homepage should retain that selection when opening the workspace.
- After deploying the new commit, repeat these checks on the actual hosted URL. A source push alone does not update a deployment configured for manual releases.

The `apps/web/tests/browser-home.cjs` regression checks desktop/mobile homepage controls, same-origin workspace navigation, current workspace tabs and logo, and persistence of the selected theme. The existing wallet/security browser suite is unchanged.
