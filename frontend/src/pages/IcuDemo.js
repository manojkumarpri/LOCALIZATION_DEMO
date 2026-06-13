// frontend/src/pages/IcuDemo.js
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function IcuDemo() {
  const { t } = useTranslation('demo'); // use demo namespace
  const [name, setName] = useState('Manoj');
  const [count, setCount] = useState(0);
  const [role, setRole] = useState('guest');

  return (
    <div style={{ padding: 20 }}>
      <h2>ICU Demo (namespace: demo)</h2>

      <section style={{ marginBottom: 20 }}>
        <h3>Interpolation</h3>
        <p>{t('user.greeting', { name })}</p>
        <label>
          Name: <input value={name} onChange={e => setName(e.target.value)} />
        </label>
      </section>

      <section style={{ marginBottom: 20 }}>
        <h3>Pluralization (ICU)</h3>
        <p>{t('items.count', { count })}</p>
        <div style={{ marginTop: 8 }}>
          <button onClick={() => setCount(c => Math.max(0, c - 1))}>-</button>
          <span style={{ margin: '0 12px' }}>{count}</span>
          <button onClick={() => setCount(c => c + 1)}>+</button>
        </div>
      </section>

      <section style={{ marginBottom: 20 }}>
        <h3>Select (ICU)</h3>
        <p>{t('user.roleMessage', { role })}</p>
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="admin">admin</option>
          <option value="guest">guest</option>
          <option value="other">other</option>
        </select>
      </section>

      <section>
        <h3>RTL sample</h3>
        <p>{t('rtl.sample')}</p>
        <small>Switch to an RTL language (e.g., ar) to see direction change.</small>
      </section>
    </div>
  );
}
