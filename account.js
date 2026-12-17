/* English Pathways — student accounts (sign up / sign in) with Firebase.
   Turn it on by filling FIREBASE in content.js. Each student's progress is
   saved to their own record (users/{uid}) so it follows them to any device. */
const cfg = window.FIREBASE || (typeof FIREBASE !== "undefined" ? FIREBASE : null);
const box = document.getElementById("account");

if (cfg && cfg.apiKey) start().catch(e => { console.error(e); });

async function start() {
  const V = "10.12.2", base = `https://www.gstatic.com/firebasejs/${V}/`;
  const { initializeApp } = await import(base + "firebase-app.js");
  const A = await import(base + "firebase-auth.js");
  const F = await import(base + "firebase-firestore.js");
  const app = initializeApp(cfg);
  const auth = A.getAuth(app), db = F.getFirestore(app);
  const esc = s => String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let user = null, timer = null, ready = false;

  /* ----- sync ----- */
  window.EPSync = {
    push(state) {
      if (!user || !ready) return;
      clearTimeout(timer);
      timer = setTimeout(() => F.setDoc(F.doc(db, "users", user.uid), {
        progress: JSON.stringify(state), name: state.name || user.displayName || "", email: user.email || "", updated: F.serverTimestamp()
      }, { merge: true }).catch(e => console.error(e)), 900);
    }
  };

  A.onAuthStateChanged(auth, async u => {
    user = u; ready = false; paint();
    if (!u) return;
    try {
      const snap = await F.getDoc(F.doc(db, "users", u.uid));
      const local = EP.get(), remote = snap.exists() && snap.data().progress ? JSON.parse(snap.data().progress) : null;
      if (remote && (remote.updated || 0) >= (local.updated || 0)) EP.set(remote);
      else if (remote && local.activity && local.activity.length) {
        // merge: keep everything done on either device
        const m = Object.assign({}, remote, local);
        for (const k of ["ticks", "milestones", "notes", "cando", "kit"]) m[k] = Object.assign({}, remote[k], local[k]);
        m.activity = [...new Set([...(remote.activity || []), ...(local.activity || [])])];
        EP.set(m);
      }
      ready = true;
      EP.setName(u.displayName);
      window.EPSync.push(EP.get());
    } catch (e) { console.error(e); ready = true; EP.toast("Signed in, but your saved progress couldn’t load. Check your connection."); }
  });

  /* ----- header button ----- */
  function paint() {
    if (user) {
      const n = user.displayName || (user.email || "").split("@")[0];
      box.innerHTML = `<button class="acctBtn" id="acctMe" title="${esc(user.email)}"><span class="avatar">${esc(n.charAt(0).toUpperCase())}</span><span class="acctName">${esc(n)}</span></button>
        <div class="acctMenu" id="acctMenu" hidden><div class="small muted">${esc(user.email)}</div><div class="small" style="color:var(--ok);margin:4px 0 10px">✓ Progress saved to your account</div><button id="acctOut">Sign out</button></div>`;
      document.getElementById("acctMe").onclick = () => { const m = document.getElementById("acctMenu"); m.hidden = !m.hidden; };
      document.getElementById("acctOut").onclick = async () => { await A.signOut(auth); EP.toast("Signed out. Your progress is safe in your account."); };
    } else {
      box.innerHTML = `<button class="ghost" id="acctIn">Sign in</button><button class="primary" id="acctUp">Sign up</button>`;
      document.getElementById("acctIn").onclick = () => openDialog("in");
      document.getElementById("acctUp").onclick = () => openDialog("up");
    }
  }

  /* ----- sign-in / sign-up dialog ----- */
  const dlg = document.createElement("dialog");
  dlg.className = "acctDlg";
  document.body.appendChild(dlg);
  function openDialog(mode) {
    const up = mode === "up";
    dlg.innerHTML = `<form method="dialog" id="acctForm">
      <button type="button" class="ghost close" id="dlgX" aria-label="Close">✕</button>
      <div class="eyebrow">${esc(SITE.name)}</div>
      <h2>${up ? "Create your free account" : "Welcome back"}</h2>
      <p class="muted small">${up ? "Save your progress and continue on any phone or computer." : "Sign in to continue your journey."}</p>
      <button type="button" id="gBtn" class="gBtn"><svg viewBox="0 0 48 48" width="20" height="20"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.2-13.5-10l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>Continue with Google</button>
      <div class="or"><span>or with email</span></div>
      ${up ? `<label>Your name<input type="text" id="aName" autocomplete="name" required></label>` : ""}
      <label>Email<input type="email" id="aEmail" autocomplete="email" required></label>
      <label>Password<input type="password" id="aPass" autocomplete="${up ? "new-password" : "current-password"}" minlength="6" required></label>
      <p class="err" id="aErr" role="alert"></p>
      <button type="submit" class="primary wide">${up ? "Create account" : "Sign in"}</button>
      <p class="small center">${up ? `Already have an account? <a href="#" id="swap">Sign in</a>` : `New here? <a href="#" id="swap">Create an account</a> · <a href="#" id="forgot">Forgot password?</a>`}</p>
    </form>`;
    const $ = id => dlg.querySelector("#" + id), err = m => { $("aErr").textContent = m; };
    $("dlgX").onclick = () => dlg.close();
    $("swap").onclick = e => { e.preventDefault(); openDialog(up ? "in" : "up"); };
    if ($("forgot")) $("forgot").onclick = async e => {
      e.preventDefault(); const em = $("aEmail").value.trim();
      if (!em) return err("Type your email above first, then press “Forgot password?” again.");
      try { await A.sendPasswordResetEmail(auth, em); err(""); EP.toast("Check your email for a reset link."); } catch (x) { err(nice(x)); }
    };
    $("gBtn").onclick = async () => {
      try { await A.signInWithPopup(auth, new A.GoogleAuthProvider()); dlg.close(); EP.toast("Welcome! Your progress now saves to your account."); } catch (x) { err(nice(x)); }
    };
    $("acctForm").onsubmit = async e => {
      e.preventDefault(); err("");
      const em = $("aEmail").value.trim(), pw = $("aPass").value;
      try {
        if (up) {
          const r = await A.createUserWithEmailAndPassword(auth, em, pw);
          const nm = $("aName").value.trim();
          if (nm) { await A.updateProfile(r.user, { displayName: nm }); EP.setName(nm); paint(); }
          EP.toast("Account created. Welcome, " + (nm || "learner") + "!");
        } else { await A.signInWithEmailAndPassword(auth, em, pw); EP.toast("Welcome back!"); }
        dlg.close();
      } catch (x) { err(nice(x)); }
    };
    dlg.showModal();
  }
  function nice(x) {
    const c = (x && x.code) || "";
    return ({
      "auth/email-already-in-use": "That email already has an account. Try signing in.",
      "auth/invalid-credential": "Email or password is not correct.",
      "auth/wrong-password": "Email or password is not correct.",
      "auth/user-not-found": "No account with that email yet. Try signing up.",
      "auth/weak-password": "Please use at least 6 characters for your password.",
      "auth/invalid-email": "That email address doesn’t look right.",
      "auth/popup-closed-by-user": "The Google window was closed. Please try again.",
      "auth/too-many-requests": "Too many tries. Please wait a minute and try again.",
      "auth/network-request-failed": "No connection. Check your internet and try again."
    })[c] || "Something went wrong. Please try again.";
  }
  paint();
}
