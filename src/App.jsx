import React, { useMemo, useState } from 'react';

const money = (v) => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(v);
function calculate(p, annual, n) {
  const r = annual / 1200;
  const emi = r === 0 ? p / n : p * r * (1+r)**n / ((1+r)**n-1);
  return {emi, totalPayment:emi*n, totalInterest:emi*n-p};
}

export default function App() {
  const [amount,setAmount] = useState('500000');
  const [rate,setRate] = useState('9');
  const [tenure,setTenure] = useState('60');
  const [errors,setErrors] = useState({});
  const [result,setResult] = useState(()=>calculate(500000,9,60));
  const p=Number(amount), r=Number(rate), n=Number(tenure);
  const split=useMemo(()=>result && result.totalPayment>0 ? {p:p/result.totalPayment*100,i:result.totalInterest/result.totalPayment*100}:{p:0,i:0},[result,p]);

  function submit(e) {
    e.preventDefault(); const next={};
    if(!amount.trim()||!Number.isFinite(p)||p<=0||p>1e9) next.amount='Enter an amount greater than ₹0 (maximum ₹1,00,00,00,000).';
    if(!rate.trim()||!Number.isFinite(r)||r<0||r>100) next.rate='Enter an annual rate between 0% and 100%.';
    if(!tenure.trim()||!Number.isInteger(n)||n<1||n>600) next.tenure='Enter whole months between 1 and 600.';
    setErrors(next); if(Object.keys(next).length){setResult(null);return;} setResult(calculate(p,r,n));
  }
  function change(setter,key,value){setter(value);if(errors[key])setErrors(old=>({...old,[key]:''}));}

  return <div className="app">
    <div className="announcement"><span className="dot"/> Plan smarter. Borrow responsibly. <span className="announcement-right">A simple financial planning tool</span></div>
    <header className="navbar">
      <a className="brand" href="#"><span className="brand-symbol">₹</span><span className="brand-copy"><strong>credit<span>samadhaan</span></strong><small>FINANCIAL WELLNESS</small></span></a>
      <nav><a className="active" href="#calculator">EMI Calculator</a><a href="#how">How it works</a><a href="#about">About</a></nav>
      <a className="nav-cta" href="#calculator">Calculate EMI <span>↗</span></a>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><i/> LOAN PLANNING, MADE SIMPLE</div><h1>Make your next move<br/>with <em>confidence.</em></h1><p>Understand your monthly repayments before you make a commitment. Get a clear estimate in seconds.</p><div className="hero-points"><span><b>✓</b> Quick calculation</span><span><b>✓</b> Clear breakdown</span><span><b>✓</b> No sign-up needed</span></div></div>
        <div className="hero-art"><div className="orbit one"/><div className="orbit two"/><div className="art-card"><div className="art-kicker"><span>↗</span> YOUR FINANCIAL SNAPSHOT</div><small>Estimated monthly EMI</small><strong>₹10,380<span>/mo</span></strong><div className="mini-chart">{Array.from({length:12},(_,i)=><i key={i} style={{height:`${25+(i*19)%70}%`}}/>)}</div><div className="art-bottom"><span>Plan ahead</span><b>Stay in control ↗</b></div></div><div className="float-note"><b>✓</b><span><strong>Clarity starts here</strong><small>Know your numbers first</small></span></div><div className="spark">✳</div></div>
      </section>
      <section className="calculator-section" id="calculator">
        <div className="section-heading"><div><div className="eyebrow"><i/> YOUR EMI AT A GLANCE</div><h2>Loan EMI calculator</h2></div><p>Adjust your loan details to see how your monthly payment changes.</p></div>
        <div className="calculator-card">
          <form className="input-panel" onSubmit={submit} noValidate>
            <div className="panel-heading"><div><span className="step">01 / LOAN DETAILS</span><h3>Tell us about your loan</h3></div><span className="panel-icon">⌁</span></div>
            <div className="field"><div className="label-line"><label htmlFor="amount">Loan amount</label><span>IN RUPEES (₹)</span></div><div className="input-wrap"><b>₹</b><input id="amount" type="number" min="1" max="1000000000" value={amount} onChange={e=>change(setAmount,'amount',e.target.value)} aria-invalid={!!errors.amount}/></div>{errors.amount&&<small className="error">{errors.amount}</small>}<input className="range" aria-label="Loan amount slider" type="range" min="50000" max="5000000" step="25000" value={Math.min(5000000,Math.max(50000,p||50000))} onChange={e=>change(setAmount,'amount',e.target.value)}/><div className="range-labels"><span>₹50,000</span><span>₹50,00,000</span></div></div>
            <div className="field"><div className="label-line"><label htmlFor="rate">Interest rate</label><span>PER ANNUM (%)</span></div><div className="input-wrap"><input id="rate" type="number" min="0" max="100" step="0.01" value={rate} onChange={e=>change(setRate,'rate',e.target.value)} aria-invalid={!!errors.rate}/><b className="suffix">%</b></div>{errors.rate&&<small className="error">{errors.rate}</small>}</div>
            <div className="field"><div className="label-line"><label htmlFor="tenure">Loan tenure</label><span>IN MONTHS</span></div><div className="input-wrap"><input id="tenure" type="number" min="1" max="600" step="1" value={tenure} onChange={e=>change(setTenure,'tenure',e.target.value)} aria-invalid={!!errors.tenure}/><b className="suffix">Months</b></div>{errors.tenure&&<small className="error">{errors.tenure}</small>}<div className="tenure-hint">That's approximately <strong>{Number.isInteger(n)&&n>0?(n/12).toFixed(1):'—'} years</strong></div></div>
            <button className="calculate-btn" type="submit">Calculate my EMI <span>→</span></button><div className="secure-note">♧ Your details stay on this page. No sign-up required.</div>
          </form>
          <section className="results-panel" aria-live="polite"><div className="results-top"><div><span className="step">02 / YOUR RESULTS</span><h3>Your repayment<br/>summary</h3></div><span className="estimate">✦ Estimate</span></div>
            {result?<><div className="emi-box"><span>YOUR MONTHLY EMI</span><strong>{money(result.emi)}<small> / month</small></strong><p>Your estimated fixed monthly payment</p></div><div className="breakdown-title"><b>Payment breakdown</b><span>Over {n} months</span></div><div className="breakdown"><i style={{width:`${Math.max(0,Math.min(100,split.p))}%`}}/><b style={{width:`${Math.max(0,Math.min(100,split.i))}%`}}/></div><div className="legend"><span><i/>Principal <strong>{money(p||0)}</strong></span><span><i/>Interest <strong>{money(result.totalInterest)}</strong></span></div><div className="summary-rows"><div><span>Total interest</span><strong>{money(result.totalInterest)}</strong></div><div><span>Total amount payable</span><strong>{money(result.totalPayment)}</strong></div></div><div className="footnote">ⓘ This is an estimate. Actual figures may vary based on lender terms, fees and rounding.</div></>:<div className="empty"><b>!</b><h4>Let's check those details</h4><p>Update the highlighted fields and calculate again to view your estimate.</p></div>}
          </section>
        </div>
      </section>
      <section className="trust-strip" id="how"><div><b>01</b><span><strong>Enter your details</strong><small>Add the amount, rate and tenure.</small></span></div><div><b>02</b><span><strong>Get your estimate</strong><small>See your EMI in a few seconds.</small></span></div><div><b>03</b><span><strong>Plan with clarity</strong><small>Understand your total repayment.</small></span></div></section>
    </main>
    <footer id="about"><strong>credit<span>samadhaan</span></strong><p>Helping you make more informed financial decisions.</p><small>© 2026 Credit Samadhaan · Sample EMI calculator</small></footer>
  </div>;
  
}