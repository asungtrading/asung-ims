/* ims-photo.js — 사진 앱 후보 카드 (photo-2b · 2026-12-04 · 대화 Claude)
   ph v2 (2026-12-07 · 판정 1945 = A · 대화 Claude): opts.grouped — 같은 제품의 후보를 카드 하나로(머리 = SKU · 이름 · 지금 대표 · 수 · 「Reject all (N)…」)
     · 타일 = 사진 · AI 표시 · 앱 제안 · 시각 · 보낸 사람 · 단추(Main · Extra · ✕) · 크기 · KB 는 사진 title 로 · 「Waiting for review」 칩은 탭이 말하므로 뺌
     · products.html 칸(compact)과 grouped 아닌 목록은 ph v1 그대로 · 창구 · DB 무변
   ─────────────────────────────────────────────────────────────
   쓰는 화면 둘: photo-candidates.html(모든 제품 · 거르기) · products.html(그 제품의 후보 칸 · compact)
   창구(asung-wms · 마지막 정의):
     photo_candidate_list(p_product_id, p_status, p_limit, p_copy_state) — photo-2a 20261204200000
     photo_candidate_decide(p_id, p_decision replace_main|extra|reject, p_note) — photo-1a 20261204173000
     photo_candidate_retry(p_id) — photo-1b 20261204190000
   ⭐ 판정(photo-2): 미리 보기 = 비공개 상자 서명 URL 120 초(createSignedUrls · 상자 정책이 ims_can_view('photo') 로 막는다 · 창구 없음)
      · 착지한 사진은 공개 상자 경로(landed_photo.storage_path)로 그린다(7 일 뒤 비공개 원본이 지워져도 보인다)
      · became_main = extra 로 올렸는데 사진이 없던 제품이라 대표가 됨 — 화면 표시만(판정 2 가)
   ⚠️ 거부(ok:false)는 code 로 가른다 — 1a 글은 「—」 · 1b 글은 「-」 라 글을 비교하지 않는다
   ⚠️ 승인 · 거부 · 다시 시도 단추는 can_decide(perms 에 photo 글자 그대로)일 때만 — photo:read 는 보기만
   ───────────────────────────────────────────────────────────── */
(function(){
  const VER = "ph v2";
  const H = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pub = (bucket, path) => `${window.IMS_CONFIG.SUPABASE_URL}/storage/v1/object/public/${bucket}/${String(path).split("/").map(encodeURIComponent).join("/")}`;
  const when = t => t ? new Date(t).toLocaleString("en-CA", { year:"numeric", month:"short", day:"numeric", hour:"numeric", minute:"2-digit" }) : "";
  const whenShort = t => { if(!t) return ""; const d = new Date(t), n = new Date(); const tm = d.toLocaleTimeString("en-CA", { hour:"numeric", minute:"2-digit" });
    return d.toDateString() === n.toDateString() ? tm : d.toLocaleDateString("en-CA", { month:"short", day:"numeric" }) + " " + tm; };   // ph v2 — 타일은 짧게(오늘이면 시각만)
  const DEC = { replace_main: "main photo", extra: "extra photo" };
  const SIGN_SEC = 120;   // 판정 4

  function injectCss(){
    if(document.getElementById("imsPhotoCss")) return;
    const st = document.createElement("style"); st.id = "imsPhotoCss";
    st.textContent = `
      .phc-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:12px;padding:12px 14px}
      .phc-list.compact{grid-template-columns:minmax(0,1fr)}
      .phc-card{display:flex;gap:12px;border:1px solid var(--line,#e5e9ef);border-radius:12px;padding:10px;background:var(--ims-surface,#fff)}
      .phc-card.st-pending{border-color:#e8b84a}
      .phc-card.st-failed{border-color:#e0786c}
      .phc-img{flex:0 0 132px;width:132px;height:132px;border:1px solid var(--line,#e5e9ef);border-radius:10px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff;cursor:zoom-in}
      .phc-img img{max-width:100%;max-height:100%;object-fit:contain}
      .phc-img .none{font-size:11.5px;color:#6b7686;text-align:center;padding:6px;cursor:default}
      .phc-body{flex:1;min-width:0;font-size:12.5px;display:flex;flex-direction:column;gap:4px}
      .phc-top{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .phc-sku{font-family:var(--mono,ui-monospace,monospace);font-weight:700;font-size:13px}
      .phc-nm{color:var(--muted,#6b7686);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .phc-chips{display:flex;gap:5px;flex-wrap:wrap}
      .phc-meta{color:var(--muted,#6b7686);font-size:11.5px}
      .phc-note{white-space:pre-wrap}
      .phc-good{color:var(--good,#16a34a);font-weight:600}
      .phc-warn{color:var(--warn,#b45309);font-weight:600}
      .phc-bad{color:var(--bad,#dc2626);font-weight:600}
      .phc-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
      .phc-now{flex:0 0 76px;text-align:center;font-size:10.5px;color:var(--muted,#6b7686)}
      .phc-now .im{width:74px;height:74px;border:1px solid var(--line,#e5e9ef);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;margin:0 auto 3px;background:#fff}
      .phc-now img{max-width:100%;max-height:100%;object-fit:contain}
      .phc-ov{position:fixed;inset:0;z-index:9000;background:rgba(16,22,30,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:10px;cursor:zoom-out}
      .phc-ov img{max-width:92vw;max-height:84vh;background:#fff;border-radius:10px}
      .phc-ov .cap{color:#fff;font-size:12.5px}
      .phg-list{display:flex;flex-direction:column;gap:12px;padding:12px 14px}
      .phg-card{border:1px solid var(--line,#e5e9ef);border-radius:12px;padding:10px 12px;background:var(--ims-surface,#fff)}
      .phg-card.has-pending{border-color:#e8b84a}
      .phg-card.has-failed{border-color:#e0786c}
      .phg-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}
      .phg-now{flex:0 0 auto;text-align:center;font-size:10.5px;color:var(--muted,#6b7686)}
      .phg-now .im{width:52px;height:52px;border:1px solid var(--line,#e5e9ef);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff;margin:0 auto 2px}
      .phg-now img{max-width:100%;max-height:100%;object-fit:contain}
      .phg-id{flex:1;min-width:0}
      .phg-id .phc-nm{font-size:12.5px}
      .phg-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
      .phg-tile{display:flex;flex-direction:column;gap:3px;font-size:11.5px;min-width:0}
      .phg-tile .phc-img{position:relative;flex:none;width:100%;height:auto;aspect-ratio:1}
      .phg-tag{position:absolute;top:4px;font-size:10.5px;line-height:1.5;padding:0 5px;border-radius:4px;background:var(--ims-surface,#fff);border:1px solid var(--line,#e5e9ef);color:var(--muted,#6b7686)}
      .phg-tag.ai{left:4px;color:var(--bad,#dc2626);border-color:#e0786c}
      .phg-tag.app{right:4px}
      .phg-tile .phc-meta{font-size:11px}
      .phg-acts{display:flex;gap:4px;flex-wrap:wrap}
      .phg-acts .pobtn{padding:3px 8px;font-size:11.5px}
      @media (max-width:760px){.phg-list{padding:10px}.phg-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.phg-now{display:none}}
      @media (max-width:760px){.phc-list{grid-template-columns:minmax(0,1fr);padding:10px}.phc-img{flex-basis:96px;width:96px;height:96px}.phc-now{display:none}}
    `;
    document.head.appendChild(st);
  }

  function stateOf(r){ return r.status === "approved" ? (r.copy_state || "approved") : r.status; }
  function stateChip(r){
    if(r.status === "pending") return '<span class="chip warn">Waiting for review</span>';
    if(r.status === "rejected") return '<span class="chip bad">Rejected</span>';
    const m = { waiting:["", "Approved — copies within a minute"], copying:["", "Copying…"], done:["good", "On the product"], failed:["bad", "Copy failed"] }[r.copy_state] || ["", "Approved"];
    return `<span class="chip ${m[0]}">${H(m[1])}</span>`;
  }
  function msgOf(d){
    if(!d) return "Not saved.";
    const s = Object.values(d).find(v => typeof v === "string" && /nothing was (saved|changed)/i.test(v));
    return s || d.message || ("Not saved" + (d.code ? " (" + d.code + ")" : "") + ".");
  }

  function rowHtml(r, data, o){
    const photoBucket = data.photo_bucket || "product-images";
    const landed = r.landed_photo && r.landed_photo.storage_path ? r.landed_photo : null;
    let img, zoom = "";
    if(landed){ const u = pub(photoBucket, landed.storage_path); img = `<img src="${H(u)}" alt="" loading="lazy">`; zoom = ` data-zpub="${H(u)}"`; }
    else if(!r.file_removed_at && r.storage_path){ img = `<img data-sign="${H(r.storage_path)}" alt="" style="opacity:0">`; zoom = ` data-zsign="${H(r.storage_path)}"`; }
    else img = '<span class="none">Original file cleared</span>';

    const kb = r.byte_size ? Math.round(r.byte_size / 1024) : null;
    const chips = [stateChip(r)];
    if(r.intent) chips.push(`<span class="chip" title="What the photo app suggested — you can choose differently">App: ${r.intent === "replace_main" ? "main" : "extra"}</span>`);
    if(r.ai_generated) chips.push('<span class="chip bad" title="An AI step made this picture — check that the label text and the product look right">AI generated — check the label</span>');
    if(r.product_active === false) chips.push('<span class="chip">product inactive</span>');

    const lines = [];
    lines.push(`<div class="phc-meta">Sent ${H(when(r.uploaded_at))} by ${H(r.uploaded_by || "?")}${r.own_upload ? " (you)" : ""}`
      + `${r.width ? " · " + H(r.width) + "×" + H(r.height) : ""}${kb ? " · " + H(kb) + " KB" : ""}`
      + `${r.scanned_code && r.scanned_code !== r.sku ? " · scanned " + H(r.scanned_code) : ""}</div>`);
    if(r.note) lines.push(`<div class="phc-note">${H(r.note)}</div>`);
    if(r.status !== "pending"){
      lines.push(`<div class="phc-meta">${r.status === "rejected" ? "Rejected" : "Approved as " + H(DEC[r.decision] || r.decision)} by ${H(r.decided_by || "?")} · ${H(when(r.decided_at))}</div>`);
      if(r.decision_note && r.decision_note !== r.note) lines.push(`<div class="phc-note phc-meta">“${H(r.decision_note)}”</div>`);
    }
    if(r.became_main) lines.push('<div class="phc-good">Became the main photo — the product had no photo of its own.</div>');
    if(landed){
      if(!landed.is_active) lines.push('<div class="phc-warn">Turned off on the product since.</div>');
      else if(landed.is_primary && !r.became_main) lines.push('<div class="phc-good">Main photo now.</div>');
      else if(!landed.is_primary) lines.push('<div class="phc-meta">Extra photo on the product.</div>');
    }
    if(r.status === "approved" && r.copy_state === "failed"){
      lines.push(`<div class="phc-bad">${H(r.copy_error || "The copy stopped.")}</div>`);
      lines.push(`<div class="phc-meta">Tried ${H(r.copy_attempts || 0)} time${r.copy_attempts === 1 ? "" : "s"}${r.copy_queued_at ? " · last sent back " + H(when(r.copy_queued_at)) : ""}</div>`);
    } else if(r.status === "approved" && r.copy_state === "waiting" && r.copy_queued_at){
      lines.push(`<div class="phc-meta">Sent back to copy ${H(when(r.copy_queued_at))}</div>`);
    }
    if(r.file_removed_at) lines.push(`<div class="phc-meta">Original file cleared ${H(when(r.file_removed_at))}${r.status === "rejected" ? " — it can no longer be approved" : ""}</div>`);

    const acts = [];
    if(data.can_decide){
      if(r.status === "pending"){
        acts.push(`<button class="pobtn go" data-ph="decide" data-dec="replace_main" data-id="${H(r.id)}" title="It becomes the main photo — the current main photo is turned off, not deleted">Make main photo</button>`);
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="extra" data-id="${H(r.id)}" title="Added after the other photos — if the product has none it becomes the main photo">Add as extra</button>`);
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="reject" data-id="${H(r.id)}">Reject…</button>`);
      } else if(r.status === "rejected" && !r.file_removed_at){
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="replace_main" data-id="${H(r.id)}">Approve as main</button>`);
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="extra" data-id="${H(r.id)}">Approve as extra</button>`);
      } else if(r.status === "approved" && r.copy_state === "failed"){
        acts.push(`<button class="pobtn go" data-ph="retry" data-id="${H(r.id)}">Try again</button>`);
      }
    }

    let now = "";
    if(r.status === "pending" && o.showNow !== false){
      const mp = r.main_photo;
      now = `<div class="phc-now"><div class="im">${mp && mp.storage_path ? `<img src="${H(pub(photoBucket, mp.storage_path))}" alt="" loading="lazy">` : '<span style="font-size:10px">none</span>'}</div>${mp ? (mp.from_parent ? "Now (single's)" : "Main now") : "No photo now"}</div>`;
    }

    const top = o.compact ? "" : `<div class="phc-top"><a class="lnk phc-sku" href="products.html?id=${encodeURIComponent(r.product_id)}" title="Open the product">${H(r.sku)}</a></div><div class="phc-nm" title="${H(r.name)}">${H(r.name)}</div>`;
    return `<div class="phc-card st-${H(stateOf(r))}" data-row="${H(r.id)}">
      <div class="phc-img"${zoom}>${img}</div>
      <div class="phc-body">${top}<div class="phc-chips">${chips.join("")}</div>${lines.join("")}${acts.length ? `<div class="phc-acts">${acts.join("")}</div>` : ""}</div>
      ${now}</div>`;
  }

  /* ph v2 — 타일 하나(grouped) */
  function tileHtml(r, data){
    const photoBucket = data.photo_bucket || "product-images";
    const landed = r.landed_photo && r.landed_photo.storage_path ? r.landed_photo : null;
    let img, zoom = "";
    if(landed){ const u = pub(photoBucket, landed.storage_path); img = `<img src="${H(u)}" alt="" loading="lazy">`; zoom = ` data-zpub="${H(u)}"`; }
    else if(!r.file_removed_at && r.storage_path){ img = `<img data-sign="${H(r.storage_path)}" alt="" style="opacity:0">`; zoom = ` data-zsign="${H(r.storage_path)}"`; }
    else img = '<span class="none">Original file cleared</span>';
    const kb = r.byte_size ? Math.round(r.byte_size / 1024) : null;
    const tip = [r.width ? r.width + "×" + r.height : "", kb ? kb + " KB" : "", r.scanned_code && r.scanned_code !== r.sku ? "scanned " + r.scanned_code : "", "click to see it large"].filter(Boolean).join(" · ");
    const tags = (r.ai_generated ? '<span class="phg-tag ai" title="An AI step made this picture — check that the label text and the product look right">AI</span>' : "")
      + (r.intent ? `<span class="phg-tag app" title="What the photo app suggested — you can choose differently">app: ${r.intent === "replace_main" ? "main" : "extra"}</span>` : "");
    const lines = [`<div class="phc-meta" title="Sent ${H(when(r.uploaded_at))}">${H(whenShort(r.uploaded_at))} · ${H(r.uploaded_by || "?")}${r.own_upload ? " (you)" : ""}</div>`];
    if(r.note) lines.push(`<div class="phc-note phc-meta">${H(r.note)}</div>`);
    if(r.status !== "pending"){
      lines.push(`<div>${stateChip(r)}</div>`);
      lines.push(`<div class="phc-meta">${r.status === "rejected" ? "Rejected" : "As " + H(DEC[r.decision] || r.decision)} · ${H(r.decided_by || "?")} · ${H(when(r.decided_at))}</div>`);
      if(r.decision_note && r.decision_note !== r.note) lines.push(`<div class="phc-note phc-meta">“${H(r.decision_note)}”</div>`);
    }
    if(r.became_main) lines.push('<div class="phc-good">Became the main photo</div>');
    if(landed){
      if(!landed.is_active) lines.push('<div class="phc-warn">Turned off since</div>');
      else if(landed.is_primary && !r.became_main) lines.push('<div class="phc-good">Main photo now</div>');
    }
    if(r.status === "approved" && r.copy_state === "failed") lines.push(`<div class="phc-bad">${H(r.copy_error || "The copy stopped.")}</div><div class="phc-meta">Tried ${H(r.copy_attempts || 0)}×</div>`);
    if(r.file_removed_at && r.status === "rejected") lines.push('<div class="phc-meta">File cleared — can no longer be approved</div>');
    const acts = [];
    if(data.can_decide){
      if(r.status === "pending"){
        acts.push(`<button class="pobtn go" data-ph="decide" data-dec="replace_main" data-id="${H(r.id)}" title="Make it the main photo — the current main photo is turned off, not deleted">Main</button>`);
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="extra" data-id="${H(r.id)}" title="Add after the other photos — if the product has none it becomes the main photo">Extra</button>`);
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="reject" data-id="${H(r.id)}" title="Reject this photo" aria-label="Reject">✕</button>`);
      } else if(r.status === "rejected" && !r.file_removed_at){
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="replace_main" data-id="${H(r.id)}">As main</button>`);
        acts.push(`<button class="pobtn" data-ph="decide" data-dec="extra" data-id="${H(r.id)}">As extra</button>`);
      } else if(r.status === "approved" && r.copy_state === "failed"){
        acts.push(`<button class="pobtn go" data-ph="retry" data-id="${H(r.id)}">Try again</button>`);
      }
    }
    return `<div class="phg-tile" data-row="${H(r.id)}"><div class="phc-img" title="${H(tip)}"${zoom}>${img}${tags}</div>${lines.join("")}${acts.length ? `<div class="phg-acts">${acts.join("")}</div>` : ""}</div>`;
  }
  /* ph v2 — 같은 제품을 카드 하나로 · 순서 = 그 제품의 첫 줄이 나온 순서(창구 순서 그대로) */
  function groupHtml(rows, data){
    const photoBucket = data.photo_bucket || "product-images";
    const order = [], by = {};
    rows.forEach(r => { const k = r.product_id || r.sku || r.id; if(!by[k]){ by[k] = []; order.push(k); } by[k].push(r); });
    return `<div class="phg-list">${order.map(k => {
      const g = by[k], f = g[0];
      const pend = g.filter(r => r.status === "pending");
      const failed = g.some(r => r.status === "approved" && r.copy_state === "failed");
      const mp = (pend[0] || f).main_photo;
      const now = `<div class="phg-now"><div class="im">${mp && mp.storage_path ? `<img src="${H(pub(photoBucket, mp.storage_path))}" alt="" loading="lazy">` : '<span style="font-size:10px">none</span>'}</div>${mp ? (mp.from_parent ? "Now (single's)" : "Main now") : "No photo now"}</div>`;
      const rejAll = data.can_decide && pend.length >= 2
        ? `<button class="pobtn" data-ph="rejectall" data-ids="${H(pend.map(r => r.id).join(","))}" data-sku="${H(f.sku || "")}" title="Reject every photo of this product that is still waiting">Reject all (${pend.length})…</button>` : "";
      return `<div class="phg-card${pend.length ? " has-pending" : ""}${failed ? " has-failed" : ""}">
        <div class="phg-head">${now}<div class="phg-id"><a class="lnk phc-sku" href="products.html?id=${encodeURIComponent(f.product_id)}" title="Open the product">${H(f.sku)}</a>${f.product_active === false ? ' <span class="chip">product inactive</span>' : ""}<div class="phc-nm" title="${H(f.name)}">${H(f.name)}</div></div>
          <span class="chip${pend.length ? " warn" : ""}">${g.length} photo${g.length === 1 ? "" : "s"}</span>${rejAll}</div>
        <div class="phg-tiles">${g.map(r => tileHtml(r, data)).join("")}</div></div>`;
    }).join("")}</div>`;
  }

  async function signAll(el, sb, bucket){
    const imgs = Array.from(el.querySelectorAll("img[data-sign]"));
    if(!imgs.length) return;
    const paths = Array.from(new Set(imgs.map(i => i.dataset.sign)));
    try {
      const { data, error } = await sb.storage.from(bucket).createSignedUrls(paths, SIGN_SEC);
      if(error) throw error;
      const by = {}; (data || []).forEach(x => { if(x && x.signedUrl && !x.error) by[x.path] = x.signedUrl; });
      imgs.forEach(i => {
        const u = by[i.dataset.sign];
        if(u){ i.src = u; i.style.opacity = "1"; }
        else i.outerHTML = '<span class="none">Preview not available</span>';
      });
    } catch(e){
      imgs.forEach(i => { i.outerHTML = '<span class="none">Preview not available</span>'; });
      console.warn("photo previews:", e && e.message);
    }
  }

  async function zoom(sb, bucket, box){
    let u = box.dataset.zpub || null;
    if(!u && box.dataset.zsign){
      const { data, error } = await sb.storage.from(bucket).createSignedUrl(box.dataset.zsign, SIGN_SEC);
      if(error || !data){ alert("The preview could not be opened: " + (error ? error.message : "no link")); return; }
      u = data.signedUrl;
    }
    if(!u) return;
    const ov = document.createElement("div"); ov.className = "phc-ov";
    ov.innerHTML = `<img src="${H(u)}" alt=""><div class="cap">Click anywhere or press Esc to close</div>`;
    const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = e => { if(e.key === "Escape") close(); };
    ov.onclick = close; document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
  }

  /* mount(el, opts) — 그 자리에 목록을 그리고 단추를 잇는다 · { reload, stop, data } 를 돌려준다
     opts: sb · productId · status(pending|approved|rejected|all) · copyState · limit · compact(제품 화면 칸) · grouped(ph v2 · 제품별 카드) · filter(row → bool)
           onData(data, error, rowsShown) · onLanded() — 지켜보던 줄이 done 이 되면(제품 화면이 상세를 다시 읽는다)
     ⭐ approved 의 waiting · copying 이 보이면 15 초마다 다시 읽는다(최대 16 번 = 4 분) — cron 84 가 1 분 안에 옮긴다 */
  function mount(el, opts){
    injectCss();
    const st = { seq: 0, timer: null, polls: 0, prev: {}, data: null, stopped: false };
    const sb = opts.sb;
    const bucketOf = () => (st.data && st.data.candidate_bucket) || "photo-candidates";

    function paint(rows, data){
      if(opts.compact){
        if(!rows.length){ el.innerHTML = ""; return; }
        const open = data.open_for_product || 0;
        el.innerHTML = `<div class="card"><h3 class="ims-sec" data-sec="photos">Photos from the app <span class="n">${rows.length}</span>`
          + `${open ? ` <span class="chip warn" style="text-transform:none">${H(open)} waiting</span>` : ""}`
          + `<a class="lnk" href="photo-candidates.html" style="margin-left:auto;font-size:11px;font-weight:400;text-transform:none">All photo candidates</a></h3>`
          + `<div class="phc-list compact">${rows.map(r => rowHtml(r, data, opts)).join("")}</div>`
          + `${data.can_decide ? "" : '<div class="note">You can look at these photos but not approve them — that needs the Photo key with write access.</div>'}</div>`;
      } else {
        el.innerHTML = rows.length ? (opts.grouped ? groupHtml(rows, data) : `<div class="phc-list">${rows.map(r => rowHtml(r, data, opts)).join("")}</div>`)
          : `<div class="msg">${H(opts.emptyText || "Nothing here.")}</div>`;
      }
      signAll(el, sb, bucketOf());
    }

    async function reload(){
      if(st.stopped) return;
      if(!el.isConnected && st.data){ stop(); return; }
      const seq = ++st.seq; clearTimeout(st.timer);
      const args = { p_product_id: opts.productId || null, p_status: opts.status || "pending", p_limit: opts.limit || 200 };
      if(opts.copyState) args.p_copy_state = opts.copyState;
      const { data, error } = await sb.rpc("photo_candidate_list", args);
      if(seq !== st.seq || st.stopped) return;
      if(error){
        el.innerHTML = opts.compact ? "" : `<div class="msg err">${H(error.message)}</div>`;
        if(opts.onData) opts.onData(null, error, []);
        return;
      }
      st.data = data;
      const all = data.rows || [];
      let landedNow = false;
      all.forEach(r => { const was = st.prev[r.id]; const now = stateOf(r); if(was && was !== "done" && now === "done") landedNow = true; st.prev[r.id] = now; });
      const rows = opts.filter ? all.filter(opts.filter) : all;
      paint(rows, data);
      if(opts.onData) opts.onData(data, null, rows);
      if(landedNow && opts.onLanded){ opts.onLanded(); }
      const busy = all.some(r => r.status === "approved" && (r.copy_state === "waiting" || r.copy_state === "copying"));
      if(busy && st.polls < 16){ st.polls++; st.timer = setTimeout(reload, 15000); }
      else if(!busy) st.polls = 0;
    }
    function stop(){ st.stopped = true; st.seq++; clearTimeout(st.timer); }

    async function decide(id, dec){
      const r = ((st.data && st.data.rows) || []).find(x => x.id === id) || {};
      let note = null;
      if(dec === "reject"){
        note = prompt(`Reject this photo of ${r.sku || "the product"}?\nReason (optional) — the person who sent it can see it:`, "");
        if(note === null) return;
        note = note.trim() || null;
      } else if(dec === "replace_main" && r.main_photo && !r.main_photo.from_parent){
        if(!confirm(`Make this the main photo of ${r.sku || "the product"}?\nThe current main photo is turned off, not deleted.`)) return;
      }
      const { data, error } = await sb.rpc("photo_candidate_decide", { p_id: id, p_decision: dec, p_note: note });
      if(error){ alert(error.message); return; }
      if(!data || data.ok === false){ alert(msgOf(data)); await reload(); return; }
      st.polls = 0; await reload();
    }
    /* ph v2 — 「Reject all (N)…」: 확인 한 번 · 사유 한 번 · 한 장씩 차례로(창구 무변) · 거부한 사진도 7 일 안엔 다시 승인 가능 */
    async function rejectAll(ids, sku){
      if(!ids.length) return;
      const note0 = prompt(`Reject all ${ids.length} waiting photos of ${sku || "this product"}?\nA rejected photo can still be approved for 7 days.\nReason (optional) — the person who sent them can see it:`, "");
      if(note0 === null) return;
      const note = note0.trim() || null;
      const bad = [];
      for(const id of ids){
        const { data, error } = await sb.rpc("photo_candidate_decide", { p_id: id, p_decision: "reject", p_note: note });
        if(error) bad.push(error.message); else if(!data || data.ok === false) bad.push(msgOf(data));
      }
      if(bad.length) alert(`${ids.length - bad.length} of ${ids.length} rejected.\n` + bad.join("\n"));
      st.polls = 0; await reload();
    }
    async function retry(id){
      const { data, error } = await sb.rpc("photo_candidate_retry", { p_id: id });
      if(error){ alert(error.message); return; }
      if(!data || data.ok === false){ alert(msgOf(data)); await reload(); return; }
      st.polls = 0; await reload();
    }

    if(!el._imsPhotoWired){
      el._imsPhotoWired = true;
      el.addEventListener("click", async ev => {
        const b = ev.target.closest("[data-ph]");
        if(b && el.contains(b)){
          ev.preventDefault();
          if(b.disabled) return;
          b.disabled = true;
          try {
            if(b.dataset.ph === "decide") await decide(b.dataset.id, b.dataset.dec);
            else if(b.dataset.ph === "retry") await retry(b.dataset.id);
            else if(b.dataset.ph === "rejectall") await rejectAll((b.dataset.ids || "").split(",").filter(Boolean), b.dataset.sku);
          } finally { if(b.isConnected) b.disabled = false; }
          return;
        }
        const z = ev.target.closest(".phc-img");
        if(z && el.contains(z) && (z.dataset.zpub || z.dataset.zsign)) zoom(sb, bucketOf(), z);
      });
    }
    return { reload, stop, get data(){ return st.data; } };
  }

  window.imsPhoto = { mount, version: VER };
})();
