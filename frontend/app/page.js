'use client';

import { useState } from 'react';
import axios from 'axios';
import styles from './page.module.css';

export default function Home() {
  const [url, setUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [expiresIn, setExpiresIn] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('shorten');
  const [statsCode, setStatsCode] = useState('');
  const [statsData, setStatsData] = useState(null);
  const [statsError, setStatsError] = useState('');

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const handleShorten = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const payload = { url };
      if (customAlias) payload.customAlias = customAlias;
      if (expiresIn) payload.expiresIn = parseInt(expiresIn);

      const response = await axios.post(`${API_URL}/shorten`, payload);
      setResult(response.data);
      setUrl('');
      setCustomAlias('');
      setExpiresIn('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const handleGetStats = async (e) => {
    e.preventDefault();
    setStatsError('');
    setStatsData(null);

    if (!statsCode) {
      setStatsError('Please enter a short code');
      return;
    }

    try {
      const response = await axios.get(`${API_URL}/stats/${statsCode}`);
      setStatsData(response.data);
    } catch (err) {
      setStatsError(err.response?.data?.error || 'Failed to fetch stats');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>🔗 URL Shortener</h1>
          <p>Shorten your long URLs and track their usage</p>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'shorten' ? styles.active : ''}`}
            onClick={() => setActiveTab('shorten')}
          >
            Shorten URL
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'stats' ? styles.active : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            View Stats
          </button>
        </div>

        {activeTab === 'shorten' && (
          <div className={styles.card}>
            <form onSubmit={handleShorten}>
              <div className={styles.formGroup}>
                <label htmlFor="url">Long URL *</label>
                <input
                  id="url"
                  type="url"
                  placeholder="https://example.com/very/long/url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="customAlias">Custom Alias (Optional)</label>
                <input
                  id="customAlias"
                  type="text"
                  placeholder="my-link"
                  value={customAlias}
                  onChange={(e) => setCustomAlias(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="expiresIn">Expires In (seconds, Optional)</label>
                <input
                  id="expiresIn"
                  type="number"
                  placeholder="3600"
                  value={expiresIn}
                  onChange={(e) => setExpiresIn(e.target.value)}
                  min="1"
                />
              </div>

              <button type="submit" disabled={loading} className={styles.submitBtn}>
                {loading ? 'Shortening...' : 'Shorten URL'}
              </button>
            </form>

            {error && <div className={styles.error}>{error}</div>}

            {result && (
              <div className={styles.result}>
                <h3>✅ Short URL Created</h3>
                <div className={styles.resultItem}>
                  <label>Short Code:</label>
                  <div className={styles.copyBox}>
                    <span>{result.shortCode}</span>
                    <button
                      onClick={() => copyToClipboard(result.shortCode)}
                      className={styles.copyBtn}
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className={styles.resultItem}>
                  <label>Short URL:</label>
                  <div className={styles.copyBox}>
                    <span>{result.shortUrl}</span>
                    <button
                      onClick={() => copyToClipboard(result.shortUrl)}
                      className={styles.copyBtn}
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className={styles.resultItem}>
                  <label>Original URL:</label>
                  <p>{result.originalUrl}</p>
                </div>

                {result.expiresAt && (
                  <div className={styles.resultItem}>
                    <label>Expires At:</label>
                    <p>{new Date(result.expiresAt).toLocaleString()}</p>
                  </div>
                )}

                {result.message && (
                  <div className={styles.info}>{result.message}</div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className={styles.card}>
            <form onSubmit={handleGetStats}>
              <div className={styles.formGroup}>
                <label htmlFor="statsCode">Short Code *</label>
                <input
                  id="statsCode"
                  type="text"
                  placeholder="ABC123"
                  value={statsCode}
                  onChange={(e) => setStatsCode(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                Get Stats
              </button>
            </form>

            {statsError && <div className={styles.error}>{statsError}</div>}

            {statsData && (
              <div className={styles.stats}>
                <h3>📊 Statistics</h3>
                <div className={styles.statItem}>
                  <label>Short Code:</label>
                  <span>{statsData.shortCode}</span>
                </div>

                <div className={styles.statItem}>
                  <label>Original URL:</label>
                  <span className={styles.urlText}>{statsData.originalUrl}</span>
                </div>

                <div className={styles.statItem}>
                  <label>Total Clicks:</label>
                  <span className={styles.clickCount}>{statsData.clicks}</span>
                </div>

                <div className={styles.statItem}>
                  <label>Created At:</label>
                  <span>{new Date(statsData.createdAt).toLocaleString()}</span>
                </div>

                {statsData.expiresAt && (
                  <div className={styles.statItem}>
                    <label>Expires At:</label>
                    <span>{new Date(statsData.expiresAt).toLocaleString()}</span>
                  </div>
                )}

                <div className={styles.statItem}>
                  <label>Status:</label>
                  <span className={statsData.isExpired ? styles.expired : styles.active}>
                    {statsData.isExpired ? '❌ Expired' : '✅ Active'}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
