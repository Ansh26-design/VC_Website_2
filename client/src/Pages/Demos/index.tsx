import { useSelector } from 'react-redux';
import { GoDownload } from 'react-icons/go';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import './Demos.css';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

const Demos = () => {
  useDocumentMetadata(ROUTES_METADATA['/demos']);

  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  const handleLaunchWebDemo = () => {
    logAnalyticsEvent('button_click', {
      button_name: 'demo_launch_web',
      button_type: 'cta',
      page_path: window.location.pathname,
    });
    window.open('/spaces365/', '_blank', 'noopener,noreferrer');
  };

  const handleDownloadWindows = () => {
    logAnalyticsEvent('button_click', {
      button_name: 'demo_download_windows',
      button_type: 'cta',
      page_path: window.location.pathname,
    });
    window.open(
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/Spaces365_Windows_24th_June_2026.exe',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleDownloadMac = () => {
    logAnalyticsEvent('button_click', {
      button_name: 'demo_download_mac',
      button_type: 'cta',
      page_path: window.location.pathname,
    });
    window.open(
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/Spaces365_Mac_15th_April_2026.dmg',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleGetOnGooglePlay = () => {
    logAnalyticsEvent('button_click', {
      button_name: 'demo_download_google_play',
      button_type: 'cta',
      page_path: window.location.pathname,
    });
    window.open(
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/VC_Showroom3d_AR+17-12-2024.apk',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className={`demos-page ${dark ? 'demos-page--dark' : 'demos-page--light'}`}>
      {/* Centered top heading */}
      <div className="demos-header">
        <h1>Win more specs. Get approvals in days, not weeks.</h1>
      </div>

      {/* Hero background image container */}
      <div
        className="demos-hero-section"
        style={{
          backgroundImage: `url("https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/LandingPageAssets/demos/Demo_bg_image.webp")`,
        }}
      >
        <div className="demos-cards-container">
          {/* Card 1: Web Experience */}
          <div className="demo-card">
            <div className="demo-card-image-wrapper">
              <img
                src="https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/LandingPageAssets/demos/Demo%20Image-1.webp"
                alt="Web Experience"
              />
            </div>
            <div className="demo-card-body">
              <h2 className="demo-card-title">Web Experience</h2>
              <p className="demo-card-subtitle">Design and visualize lighting in your browser.</p>

              <div className="demo-card-spacer" />

              <button
                className="demo-btn-web"
                onClick={handleLaunchWebDemo}
                type="button"
              >
                <span className="demo-btn-left">
                  {/* Globe SVG */}
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  Launch Web Demo
                </span>
                {/* Arrow Right SVG */}
                <svg
                  className="demo-icon-arrow"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <div className="demo-web-devices">
                <div
                  className="demo-device-pill"
                  title="Tablet View"
                >
                  <img
                    src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/DemoAssets/newTablet.png"
                    alt="Tablet"
                    className="demo-device-icon"
                  />
                </div>
                <div
                  className="demo-device-pill"
                  title="Mobile View"
                >
                  <img
                    src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/DemoAssets/newMobile.png"
                    alt="Mobile"
                    className="demo-device-icon"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Native Experience */}
          <div className="demo-card">
            <div className="demo-card-image-wrapper">
              <img
                src="https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/LandingPageAssets/demos/Demo%20Image-2.webp"
                alt="Native Experience"
              />
            </div>
            <div className="demo-card-body">
              <h2 className="demo-card-title">Native Experience</h2>
              <p className="demo-card-subtitle">
                High performance. Offline capable. Built natively.
              </p>

              <div className="demo-card-spacer" />

              <div className="demo-native-buttons">
                <button
                  className="demo-btn-native"
                  onClick={handleDownloadWindows}
                  type="button"
                >
                  <span className="demo-btn-left">
                    <img
                      src="https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/DemoAssets/Windows_logo-2%201.png"
                      alt="Windows"
                      className="demo-btn-icon"
                    />
                    Windows
                  </span>
                  <GoDownload size={18} style={{ flexShrink: 0 }} />
                </button>
                <button
                  className="demo-btn-native"
                  onClick={handleDownloadMac}
                  type="button"
                >
                  <span className="demo-btn-left">
                    <img
                      src={
                        dark
                          ? 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/DemoAssets/apple_logo_light.png'
                          : 'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/DemoAssets/Apple-Logo.png'
                      }
                      alt="macOS"
                      className="demo-btn-icon"
                    />
                    macOS
                  </span>
                  <GoDownload size={18} style={{ flexShrink: 0 }} />
                </button>
              </div>

              <div className="demo-tested-panel">
                <svg
                  className="demo-tested-icon"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="#FF3D00"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 11 11 13 15 9" />
                </svg>
                <div className="demo-tested-text">
                  <h3>Designed & Tested on:</h3>
                  <p>Windows 10/11, MacBook Air M1, M2, M3</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Augmented Reality */}
          <div className="demo-card">
            <div className="demo-card-image-wrapper">
              <img
                src="https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/LandingPageAssets/demos/Demo%20Image-3.webp"
                alt="Augmented Reality"
              />
            </div>
            <div className="demo-card-body">
              <h2 className="demo-card-title">Augmented Reality</h2>
              <p className="demo-card-subtitle">See lighting in your space before you decide.</p>

              <div className="demo-card-spacer" />

              <button
                className="demo-btn-ar"
                onClick={handleGetOnGooglePlay}
                type="button"
              >
                <span className="demo-btn-left">
                  {/* Google Play SVG */}
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    style={{ marginRight: '8px' }}
                  >
                    <path
                      d="M3.25 1.16c-.23.25-.36.63-.36 1.12v19.44c0 .49.13.87.36 1.12l.1.1 10.98-10.98v-.2L3.35 1.06l-.1.1z"
                      fill="#00b0ff"
                    />
                    <path
                      d="M14.33 11.87l3.62-3.85-11.67-6.62c-.97-.55-2.25-.43-3.03.39l11.08 11.08z"
                      fill="#00e676"
                    />
                    <path
                      d="M14.33 12.13L3.25 23.21c.78.82 2.06.94 3.03.39l11.67-6.62-3.62-3.85z"
                      fill="#ff3d00"
                    />
                    <path
                      d="M17.85 15.65l-3.52-3.52v-.25l3.52-3.52.1.06 4.17 2.37c1.19.67 1.19 1.79 0 2.47l-4.17 2.37-.1.02z"
                      fill="#ffb300"
                    />
                  </svg>
                  Get it on Google Play
                </span>
                {/* Arrow Right SVG */}
                <svg
                  className="demo-icon-arrow"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demos;
