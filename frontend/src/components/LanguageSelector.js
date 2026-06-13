// frontend/src/components/LanguageSelector.js
import React from 'react';

import LANGS from '../config/languages';

export default function LanguageSelector({ current, onChange ,onReload}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ marginRight: 8, fontWeight: 'bold' }}>Language</label>
      <select value={current} onChange={e => onChange(e.target.value)}>
        {LANGS.map(l => <option key={l.code} value={l.code}>{l.label} — {l.native}</option>)}
      </select>
      <button style={{ marginLeft: 8 }} onClick={() => onReload(current)}>Reload</button>
    </div>
  );
}
