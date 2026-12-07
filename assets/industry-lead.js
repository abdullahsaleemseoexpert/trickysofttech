/* Tricky Soft Tech: conversion pieces for industry pages.
   - Hero "free audit" form (#audit-form), sent through the same FormSubmit endpoint as the site popup.
   - Package offer block ([data-offer-until]): shown only while the site offer runs (window.TST_OFFER,
     set by strategy-popup.js, which must load first) and before the block's own end date.
   - Mobile sticky "Free audit" button (replaces the "Get Started" side tab on small screens).
   No framework, no dependencies. */
(function () {
  'use strict';
  var ENDPOINT = 'https://formsubmit.co/ajax/abdullahsaleem12570@gmail.com';
  var form = document.querySelector('#audit-form form');

  // ---------------------------------------------------------------- lead form
  if (form) {
    var btn = form.querySelector('button[type="submit"]');
    var err = form.querySelector('.ind-err');
    var ok = document.querySelector('#audit-form .ind-ok');
    var src = form.querySelector('input[name="Source Page"]');
    if (src) src.value = location.href;
    var sending = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      if (form.querySelector('input[name="_honey"]').value) return;
      if (!form.checkValidity()) { form.reportValidity(); return; }
      sending = true;
      var label = btn.innerHTML;
      err.hidden = true;
      btn.disabled = true;
      btn.textContent = 'Sending…';
      window.fetch(ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.success !== 'true' && data.success !== true) throw new Error('submit failed');
          form.hidden = true;
          ok.hidden = false;
          ok.focus();
        })
        .catch(function () {
          sending = false;
          btn.disabled = false;
          btn.innerHTML = label;
          err.hidden = false;
        });
    });
  }

  // "Free audit" links scroll to the form and put the cursor in it
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#audit-form"]');
    if (!a || !form || form.hidden) return;
    var first = form.querySelector('input[name="Full Name"]');
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 600);
  });

  // -------------------------------------------------------------- offer block
  var block = document.querySelector('[data-offer-until]');
  if (block && window.TST_OFFER && Date.now() < new Date(block.getAttribute('data-offer-until')).getTime()) {
    block.hidden = false;
    var claim = block.querySelector('[data-offer-claim]');
    claim.addEventListener('click', function () {
      if (typeof window.tstOpenStrategy === 'function') {
        window.tstOpenStrategy({
          subject: 'Christmas Offer: Full Marketing Package $500 (from ' + location.pathname.split('/').pop().replace('.html', '') + ' page) | Tricky Soft Tech',
          message: 'I would like to claim the Christmas offer: the Full Marketing Package for $500 (new conversion-focused website, first month of website SEO, and first month of Google Business Profile optimization).'
        });
      } else {
        location.href = '../contact';
      }
    });
  }

  // ------------------------------------------------------ mobile sticky button
  var target = document.getElementById('audit-form');
  var sticky = document.querySelector('.ind-sticky');
  if (target && sticky) {
    document.body.classList.add('ind-has-sticky');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        sticky.classList.toggle('ind-sticky-off', entries[0].isIntersecting);
      }, { threshold: 0.15 }).observe(target);
    } else {
      sticky.classList.remove('ind-sticky-off');
    }
  }
})();
