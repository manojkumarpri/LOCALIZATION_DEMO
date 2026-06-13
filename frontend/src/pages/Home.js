// frontend/src/pages/Home.js
import React from 'react';
import { useTranslation } from 'react-i18next';
import IcuDemo from './IcuDemo';
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
const handleClick = () => {
    navigate("/icuDemo");
  };
  return (
    <div>
      <h1>{t('home.title')}</h1>
      <p>{t('home.subtitle')}</p>

      <nav style={{ marginTop: 20 }}>
        <button>{t('nav.home')}</button>
        <button style={{ marginLeft: 8 }} onClick={()=> handleClick()}>{t('nav.about')}</button>
      </nav>

      <div style={{ marginTop: 20 }}>
        <button>{t('button.save')}</button>
      </div>
    </div>
  );
}
