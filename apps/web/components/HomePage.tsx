"use client";

import { useEffect, useState } from "react";
import { LiquidBackdrop } from "./LiquidBackdrop";

export function HomePage() {
  const [dark, setDark] = useState(true);
  const [attack, setAttack] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("solguard_theme");
      if (saved === "dark" || saved === "light") { setDark(saved === "dark"); return; }
      setDark(!matchMedia("(prefers-color-scheme: light)").matches);
    } catch { /* Optional preference. */ }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("solguard_theme", dark ? "dark" : "light"); } catch { /* Optional preference. */ }
  }, [dark]);
  return (
    <main className="home-page">
      <LiquidBackdrop />
      <header className="home-nav">
        <a className="home-logo" href="/home" aria-label="SolGuard home"><img src="/solguard-logo.png" alt="SolGuard" width="2172" height="724" /></a>
        <nav aria-label="Main navigation"><a href="#how-it-works">How it works</a><a href="#scope">Our approach</a><a href="https://github.com/layhadarries/SolGuard" target="_blank" rel="noreferrer">GitHub</a></nav>
        <div className="home-nav-actions"><button className="home-theme" type="button" aria-label={`Switch to ${dark ? "light" : "dark"} theme`} onClick={() => setDark(!dark)}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></> : <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z"/>}</svg></button><a className="home-button home-button-small" href="/">Launch app</a></div>
      </header>

      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="home-kicker"><span /> A little clarity before you sign</p>
          <h1 id="home-title">Your intent.<br/><em>Verified.</em></h1>
          <p className="home-lead">Know what your transaction is asking for.<br className="home-desktop-break"/> Before your wallet makes it happen.</p>
          <p className="home-description">SolGuard checks supported Solana transactions against the payment you actually approved. Every recipient. Every lamport.</p>
          <div className="home-hero-actions"><a className="home-button" href="/">Try SolGuard</a><a className="home-text-link" href="#how-it-works">See how it works <span aria-hidden="true">↘</span></a></div>
          <p className="home-quiet">Solana Devnet only. Use test funds.</p>
        </div>

        <div className="home-demo-wrap">
          <div className="home-orbit home-orbit-one"/><div className="home-orbit home-orbit-two"/>
          <section className="home-demo" aria-label="Illustrative transaction example">
            <div className="home-demo-top"><span className="home-mini-brand">S<span>G</span></span><span>Intent verification</span><span className="home-demo-network">DEVNET</span></div>
            <div className="home-demo-body">
              <p className="home-demo-label">YOU ASKED TO SEND</p>
              <p className="home-demo-amount">0.01 <span>SOL</span></p>
              <div className="home-demo-recipient"><span>To</span><code>Intended recipient</code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg></div>
              <div className="home-demo-divider"><span>TRANSACTION INSTRUCTIONS</span></div>
              <div className="home-demo-instruction"><span className="home-instruction-number">01</span><div><strong>Transfer 0.01 SOL</strong><span>To your intended recipient</span></div><span className="home-check" aria-label="Matches">✓</span></div>
              {attack && <div className="home-demo-instruction home-extra"><span className="home-instruction-number">02</span><div><strong>Transfer 0.50 SOL</strong><span>To a different recipient</span></div><span aria-label="Unexpected">!</span></div>}
              <div className={`home-demo-verdict ${attack ? "is-blocked" : "is-matching"}`} role="status"><span className="home-verdict-icon">{attack ? "×" : "✓"}</span><div><strong>{attack ? "That wasn’t part of the plan." : "Exactly what you intended."}</strong><span>{attack ? "BLOCK · Unexpected extra transfer" : "PASS · Payment matches the example intent"}</span></div></div>
            </div>
            <div className="home-demo-bottom"><span>Illustrative example · no live verification</span><span aria-hidden="true">◇</span></div>
          </section>
          <div className="home-scenario" role="group" aria-label="Choose an illustrative example"><button type="button" aria-pressed={!attack} onClick={() => setAttack(false)}>Matching payment</button><button type="button" aria-pressed={attack} onClick={() => setAttack(true)}>Hidden transfer</button></div>
          <p className="home-demo-caption">Try both examples. Nothing is signed or sent.</p>
        </div>
      </section>

      <section className="home-principle" aria-labelledby="principle-title"><p className="home-kicker">Execution is only part of the story</p><h2 id="principle-title">A transaction can succeed.<br/><span>And still pay the wrong person.</span></h2><p>A builder can add a payment you never asked for. SolGuard independently checks the actual instructions against your confirmed intent, before the transfer reaches your wallet.</p></section>

      <section className="home-process" id="how-it-works" aria-labelledby="process-title">
        <div className="home-section-heading"><p className="home-kicker">A clear path to your wallet</p><h2 id="process-title">You stay in control.</h2><p>The parser proposes. The verifier checks.<br/>You decide whether to sign.</p></div>
        <ol className="home-process-list"><li><span className="home-process-index">01</span><h3>Say it. Confirm it.</h3><p>Describe your SOL payment, then explicitly confirm the full recipient and exact amount.</p></li><li><span className="home-process-index">02</span><h3>See what’s inside.</h3><p>Review decoded instructions, fee policy and Devnet simulation evidence with a clear verdict.</p></li><li><span className="home-process-index">03</span><h3>Sign the checked message.</h3><p>Your wallet signs. SolGuard checks the signature and exact message again before submission.</p></li></ol>
      </section>

      <section className="home-scope" id="scope" aria-labelledby="scope-title"><div><p className="home-kicker">Independent by design</p><h2 id="scope-title">A second look.<br/><span>A clearer decision.</span></h2><p>Already have a transaction from another app? The external analyzer compares its unsigned bytes with your intended payment, without signing or submitting anything.</p><a className="home-text-link" href="/">Open the app and choose Analyze transaction <span aria-hidden="true">↗</span></a></div><div className="home-verdict-guide"><div><strong className="home-pass">PASS</strong><p>Required checks succeeded at the observed state.</p></div><div><strong className="home-warn">WARN</strong><p>A recognized condition requires your acknowledgement.</p></div><div><strong className="home-block">BLOCK</strong><p>A failed check stops wallet handoff in the transfer flow.</p></div></div></section>

      <section className="home-close"><p className="home-kicker">Trust nothing. Sign with confidence.</p><h2>A better moment<br/>before you sign.</h2><a className="home-button" href="/">Try the Devnet app</a><p>Legacy SOL transfers. One payer. Your explicit approval.</p></section>
      <footer className="home-footer"><div><a className="home-footer-brand" href="/home">SolGuard</a><span>Built by Zettabyte.</span></div><p>A PASS is an observed verification result, not a safety guarantee.<br/>Devnet only. No independent audit is claimed.</p><a href="https://github.com/layhadarries/SolGuard" target="_blank" rel="noreferrer">Explore the source</a></footer>
    </main>
  );
}
