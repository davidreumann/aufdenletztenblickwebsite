/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Instagram, ArrowLeft, Play, Film, ExternalLink } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'impressum' | 'datenschutz' | 'trailer'>('home');
  const [isLoading, setIsLoading] = useState(true);

  // Separate links configuration co-specified by user
  const TRAILER_URL = "https://youtu.be/j7vRw1Yf84s?vq=hd1080"; 
  const FULL_MOVIE_URL = "https://www.youtube.com/watch?v=PgNlDv_ZEk4";

  // 6-second loading screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleOpenTrailer = () => {
    setCurrentPage('trailer');
  };

  const FULL_MOVIE_ID = "PgNlDv_ZEk4";

  // Öffnet auf Handys direkt die YouTube-App (auch aus dem Instagram-Browser).
  // Klappt das nicht, wird nach kurzer Zeit die normale YouTube-Seite geöffnet.
  const handleOpenFullMovie = () => {
    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);

    if (isAndroid) {
      window.location.href =
        `intent://www.youtube.com/watch?v=${FULL_MOVIE_ID}#Intent;package=com.google.android.youtube;scheme=https;` +
        `S.browser_fallback_url=${encodeURIComponent(FULL_MOVIE_URL)};end`;
      return;
    }

    if (isIOS) {
      let appOpened = false;
      const onHide = () => { if (document.hidden) appOpened = true; };
      document.addEventListener('visibilitychange', onHide);
      window.addEventListener('pagehide', onHide);
      window.location.href = `youtube://www.youtube.com/watch?v=${FULL_MOVIE_ID}`;
      setTimeout(() => {
        document.removeEventListener('visibilitychange', onHide);
        window.removeEventListener('pagehide', onHide);
        if (!appOpened && !document.hidden) window.location.href = FULL_MOVIE_URL;
      }, 1500);
      return;
    }

    window.open(FULL_MOVIE_URL, '_blank');
  };

  return (
    <div className="min-h-[100dvh] w-screen bg-zinc-950 text-zinc-900 font-['Inter',sans-serif] selection:bg-yellow-400 selection:text-black flex flex-col relative overflow-x-hidden">
      {/* 6-Second Loading Screen covering full screen */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center text-white transition-opacity duration-1000">
          <div className="text-2xl md:text-5xl font-black font-['Special_Elite',cursive] tracking-wider mb-6 animate-pulse text-yellow-400">
            aufdenletztenBlick
          </div>
          <div className="w-64 h-1.5 bg-zinc-800 rounded-full overflow-hidden shadow-inner">
            <div className="h-full bg-yellow-400 rounded-full animate-[loadingProgress_6s_ease-in-out_forwards]"></div>
          </div>
          <p className="text-xs text-zinc-500 mt-4 font-mono tracking-widest uppercase">loading y2k movie project</p>
        </div>
      )}

      {/* Background layer 1: YouTube preview playing with minimal blur (2px) covering full viewport */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black">
        <iframe
          className="absolute top-1/2 left-1/2 w-[350vw] h-[350vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none filter blur-[2px]"
          src="https://www.youtube.com/embed/j7vRw1Yf84s?autoplay=1&mute=1&controls=0&disablekb=1&loop=1&playlist=j7vRw1Yf84s&playsinline=1&enablejsapi=1&rel=0&vq=hd1080&hd=1"
          title="Background YouTube Preview"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        ></iframe>
      </div>

      {/* White transparency filter (40%) over the YouTube preview to make it brighter as requested */}
      <div className="fixed inset-0 bg-white/40 pointer-events-none z-5" />

      {/* Background layer 2: New Background Image overlay */}
      <div 
        className="fixed inset-0 bg-cover bg-center z-10 filter brightness-95 pointer-events-none"
        style={{
          backgroundImage: `url("https://lh3.googleusercontent.com/pw/AP1GczOtOb0zKK8Jq2CakENx1sk45Wh6fMDsx-c4eK1IwcVNh9-ZVLDsj5K_YRpeJGhR9BxTHf90uGQyG9dnZbWtMHc9unkl7C-Aw5wi8rT1M84_GdZ5LHpNEV9x74yteWJg1nqQ2oBf-Vb_R6x7hJv4O7Cs=w3840-h2160-s-no-gm?authuser=1")`
        }}
      />

      {currentPage === 'home' && (
        <main className="flex-1 relative z-20 overflow-hidden">
          {/* Two buttons at top-[84%] on mobile, top-[81%] on desktop, side-by-side */}
          <div className="absolute top-[84%] md:top-[81%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-row items-center gap-4 md:gap-6 w-full max-w-xl justify-center px-4">
            <button
              onClick={handleOpenTrailer}
              className="py-3 px-6 md:py-4 md:px-8 bg-[#0284c7] hover:bg-[#0369a1] text-yellow-300 font-bold rounded-xl transition-all shadow-2xl flex items-center justify-center gap-2.5 group text-sm md:text-base border border-cyan-300/50 backdrop-blur-md cursor-pointer hover:scale-105 active:scale-95"
            >
              <Film className="w-4 h-4 md:w-5 md:h-5 text-yellow-300 group-hover:scale-110 transition-transform" />
              <span>Trailer ansehen</span>
            </button>

            <button
              onClick={handleOpenFullMovie}
              className="py-3 px-6 md:py-4 md:px-8 bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold rounded-xl transition-all shadow-2xl flex items-center justify-center gap-2.5 group text-sm md:text-base border border-cyan-300/50 backdrop-blur-md cursor-pointer hover:scale-105 active:scale-95"
            >
              <Play className="w-4 h-4 md:w-5 md:h-5 text-yellow-300 group-hover:scale-110 transition-transform fill-current" />
              <span>Ganzer Film</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-100 ml-1" />
            </button>
          </div>
        </main>
      )}

      {/* Trailer View with space around it on desktop, clicking backdrop returns to landing page, blurred background */}
      {currentPage === 'trailer' && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-12 cursor-pointer"
          onClick={() => setCurrentPage('home')}
        >
          <div 
            className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-700/50 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-4 left-4 z-50">
              <button
                onClick={() => setCurrentPage('home')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900/90 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-lg backdrop-blur-sm border border-zinc-700 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Zurück
              </button>
            </div>
            <iframe
              className="w-full h-full border-none"
              src="https://www.youtube.com/embed/j7vRw1Yf84s?autoplay=1&rel=0&controls=1&vq=hd1080&hd=1"
              title="Auf den letzten Blick - Official Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Impressum Page View */}
      {currentPage === 'impressum' && (
        <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 z-20 overflow-y-auto bg-[#f5f2eb]">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>

          <h1 className="text-3xl md:text-4xl font-black mb-6 tracking-tight font-['Special_Elite',cursive]">Impressum</h1>
          
          <div className="space-y-6 text-zinc-800 leading-relaxed text-sm md:text-base bg-white/80 p-6 md:p-8 rounded-2xl border border-zinc-300 shadow-sm">
            <div>
              <h2 className="font-bold text-base text-black mb-1">Angaben gemäß § 5 DDG</h2>
              <p>David Reumann</p>
            </div>

            <div>
              <h2 className="font-bold text-base text-black mb-1">Vertreten durch:</h2>
              <p>David Reumann</p>
            </div>

            <div>
              <h2 className="font-bold text-base text-black mb-1">Kontakt:</h2>
              <p>E-Mail: <a href="mailto:info@davidreumann.com" className="underline hover:text-yellow-600">info@davidreumann.com</a></p>
            </div>

            <div>
              <h2 className="font-bold text-base text-black mb-1">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
              <p>Wir nehmen nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und sind dazu auch nicht verpflichtet.</p>
            </div>

            <div>
              <h2 className="font-bold text-base text-black mb-1">Haftungsausschluss:</h2>
              <h3 className="font-semibold text-zinc-900 mt-2 mb-1">Haftung für Inhalte</h3>
              <p className="mb-3">
                Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
              </p>

              <h3 className="font-semibold text-zinc-900 mt-2 mb-1">Haftung für Links</h3>
              <p className="mb-3">
                Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
              </p>

              <h3 className="font-semibold text-zinc-900 mt-2 mb-1">Urheberrecht</h3>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-500">
              Impressum von Impressum-Generator.de. Powered by Franziska Hasselbach, Bonn.
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>
        </div>
      )}

      {/* Datenschutzerklärung Page View */}
      {currentPage === 'datenschutz' && (
        <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 z-20 overflow-y-auto bg-[#f5f2eb]">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>

          <h1 className="text-3xl md:text-4xl font-black mb-6 tracking-tight font-['Special_Elite',cursive]">Datenschutzerklärung</h1>
          
          <div className="space-y-6 text-zinc-800 leading-relaxed text-sm md:text-base bg-white/80 p-6 md:p-8 rounded-2xl border border-zinc-300 shadow-sm">
            <h2 className="text-xl font-bold text-black border-b pb-2">Datenschutz auf einen Blick</h2>
            
            <div>
              <h3 className="font-bold text-base text-black mb-1">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base text-black mb-1">Datenerfassung auf dieser Website</h3>
              <p className="font-semibold text-zinc-900 mt-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</p>
              <p className="mb-2">Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.</p>

              <p className="font-semibold text-zinc-900 mt-2">Wie erfassen wir Ihre Daten?</p>
              <p className="mb-2">Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.</p>

              <p className="font-semibold text-zinc-900 mt-2">Wofür nutzen wir Ihre Daten?</p>
              <p className="mb-2">Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden. Sofern über die Website Verträge geschlossen oder angebahnt werden können, werden die übermittelten Daten auch für Vertragsangebote, Bestellungen oder sonstige Auftragsanfragen verarbeitet.</p>

              <p className="font-semibold text-zinc-900 mt-2">Welche Rechte haben Sie bezüglich Ihrer Daten?</p>
              <p>Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-black border-b pb-2 pt-4">Allgemeine Hinweise und Pflichtinformationen</h2>
              
              <h3 className="font-bold text-base text-black mt-4 mb-1">Datenschutz</h3>
              <p className="mb-3">
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung. Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht. Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Hinweis zur verantwortlichen Stelle</h3>
              <p className="mb-3">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br />
                David Reumann<br />
                E-Mail: info@davidreumann.com<br /><br />
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Speicherdauer</h3>
              <p className="mb-3">
                Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</h3>
              <p className="mb-3">
                Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Empfänger von personenbezogenen Daten</h3>
              <p className="mb-3">
                Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
              <p className="mb-3">
                Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</h3>
              <p className="mb-3 uppercase text-xs tracking-wide">
                WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN...
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
              <p className="mb-3">
                Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde zu.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Recht auf Datenübertragbarkeit</h3>
              <p className="mb-3">
                Sie haben das Recht, Daten, die wir auf Grundlage unserer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Auskunft, Berichtigung und Löschung</h3>
              <p className="mb-3">
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-black border-b pb-2 pt-4">Plugins und Tools</h2>
              
              <h3 className="font-bold text-base text-black mt-4 mb-1">YouTube</h3>
              <p className="mb-3">
                Diese Website bindet Videos der Website YouTube ein. Betreiber der Website ist die Google Ireland Limited („Google“). Weitere Informationen finden Sie unter: <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noreferrer" className="underline text-blue-700">https://policies.google.com/privacy?hl=de</a>.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Google Fonts</h3>
              <p className="mb-3">
                Diese Seite nutzt Google Fonts. Weitere Informationen unter <a href="https://developers.google.com/fonts/faq" target="_blank" rel="noreferrer" className="underline text-blue-700">https://developers.google.com/fonts/faq</a>.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-500">
              Quelle: <a href="https://www.e-recht24.de" target="_blank" rel="noreferrer" className="underline">e-recht24.de</a>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>
        </div>
      )}

      {/* Datenschutzerklärung Page View */}
      {currentPage === 'datenschutz' && (
        <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 z-20 overflow-y-auto bg-[#f5f2eb]">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>

          <h1 className="text-3xl md:text-4xl font-black mb-6 tracking-tight font-['Special_Elite',cursive]">Datenschutzerklärung</h1>
          
          <div className="space-y-6 text-zinc-800 leading-relaxed text-sm md:text-base bg-white/80 p-6 md:p-8 rounded-2xl border border-zinc-300 shadow-sm">
            <h2 className="text-xl font-bold text-black border-b pb-2">Datenschutz auf einen Blick</h2>
            
            <div>
              <h3 className="font-bold text-base text-black mb-1">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base text-black mb-1">Datenerfassung auf dieser Website</h3>
              <p className="font-semibold text-zinc-900 mt-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</p>
              <p className="mb-2">Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.</p>

              <p className="font-semibold text-zinc-900 mt-2">Wie erfassen wir Ihre Daten?</p>
              <p className="mb-2">Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.</p>

              <p className="font-semibold text-zinc-900 mt-2">Wofür nutzen wir Ihre Daten?</p>
              <p className="mb-2">Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden. Sofern über die Website Verträge geschlossen oder angebahnt werden können, werden die übermittelten Daten auch für Vertragsangebote, Bestellungen oder sonstige Auftragsanfragen verarbeitet.</p>

              <p className="font-semibold text-zinc-900 mt-2">Welche Rechte haben Sie bezüglich Ihrer Daten?</p>
              <p>Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-black border-b pb-2 pt-4">Allgemeine Hinweise und Pflichtinformationen</h2>
              
              <h3 className="font-bold text-base text-black mt-4 mb-1">Datenschutz</h3>
              <p className="mb-3">
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung. Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht. Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Hinweis zur verantwortlichen Stelle</h3>
              <p className="mb-3">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br />
                David Reumann<br />
                E-Mail: info@davidreumann.com<br /><br />
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Speicherdauer</h3>
              <p className="mb-3">
                Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</h3>
              <p className="mb-3">
                Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Empfänger von personenbezogenen Daten</h3>
              <p className="mb-3">
                Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
              <p className="mb-3">
                Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</h3>
              <p className="mb-3 uppercase text-xs tracking-wide">
                WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN...
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
              <p className="mb-3">
                Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde zu.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Recht auf Datenübertragbarkeit</h3>
              <p className="mb-3">
                Sie haben das Recht, Daten, die wir auf Grundlage unserer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Auskunft, Berichtigung und Löschung</h3>
              <p className="mb-3">
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-black border-b pb-2 pt-4">Plugins und Tools</h2>
              
              <h3 className="font-bold text-base text-black mt-4 mb-1">YouTube</h3>
              <p className="mb-3">
                Diese Website bindet Videos der Website YouTube ein. Betreiber der Website ist die Google Ireland Limited („Google“). Weitere Informationen finden Sie unter: <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noreferrer" className="underline text-blue-700">https://policies.google.com/privacy?hl=de</a>.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Google Fonts</h3>
              <p className="mb-3">
                Diese Seite nutzt Google Fonts. Weitere Informationen unter <a href="https://developers.google.com/fonts/faq" target="_blank" rel="noreferrer" className="underline text-blue-700">https://developers.google.com/fonts/faq</a>.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-500">
              Quelle: <a href="https://www.e-recht24.de" target="_blank" rel="noreferrer" className="underline">e-recht24.de</a>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>
        </div>
      )}

      {/* Datenschutzerklärung Page View */}
      {currentPage === 'datenschutz' && (
        <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-12 z-20 overflow-y-auto bg-[#f5f2eb]">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>

          <h1 className="text-3xl md:text-4xl font-black mb-6 tracking-tight font-['Special_Elite',cursive]">Datenschutzerklärung</h1>
          
          <div className="space-y-6 text-zinc-800 leading-relaxed text-sm md:text-base bg-white/80 p-6 md:p-8 rounded-2xl border border-zinc-300 shadow-sm">
            <h2 className="text-xl font-bold text-black border-b pb-2">Datenschutz auf einen Blick</h2>
            
            <div>
              <h3 className="font-bold text-base text-black mb-1">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-base text-black mb-1">Datenerfassung auf dieser Website</h3>
              <p className="font-semibold text-zinc-900 mt-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</p>
              <p className="mb-2">Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle“ in dieser Datenschutzerklärung entnehmen.</p>

              <p className="font-semibold text-zinc-900 mt-2">Wie erfassen wir Ihre Daten?</p>
              <p className="mb-2">Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.</p>

              <p className="font-semibold text-zinc-900 mt-2">Wofür nutzen wir Ihre Daten?</p>
              <p className="mb-2">Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden. Sofern über die Website Verträge geschlossen oder angebahnt werden können, werden die übermittelten Daten auch für Vertragsangebote, Bestellungen oder sonstige Auftragsanfragen verarbeitet.</p>

              <p className="font-semibold text-zinc-900 mt-2">Welche Rechte haben Sie bezüglich Ihrer Daten?</p>
              <p>Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-black border-b pb-2 pt-4">Allgemeine Hinweise und Pflichtinformationen</h2>
              
              <h3 className="font-bold text-base text-black mt-4 mb-1">Datenschutz</h3>
              <p className="mb-3">
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung. Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht. Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Hinweis zur verantwortlichen Stelle</h3>
              <p className="mb-3">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br />
                David Reumann<br />
                E-Mail: info@davidreumann.com<br /><br />
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Speicherdauer</h3>
              <p className="mb-3">
                Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben (z. B. steuer- oder handelsrechtliche Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach Fortfall dieser Gründe.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</h3>
              <p className="mb-3">
                Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Empfänger von personenbezogenen Daten</h3>
              <p className="mb-3">
                Im Rahmen unserer Geschäftstätigkeit arbeiten wir mit verschiedenen externen Stellen zusammen. Dabei ist teilweise auch eine Übermittlung von personenbezogenen Daten an diese externen Stellen erforderlich. Wir geben personenbezogene Daten nur dann an externe Stellen weiter, wenn dies im Rahmen einer Vertragserfüllung erforderlich ist, wenn wir gesetzlich hierzu verpflichtet sind (z. B. Weitergabe an Steuerbehörden), wenn wir ein berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO an der Weitergabe haben oder wenn eine sonstige Rechtsgrundlage die Datenweitergabe erlaubt.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
              <p className="mb-3">
                Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</h3>
              <p className="mb-3 uppercase text-xs tracking-wide">
                WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN...
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
              <p className="mb-3">
                Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht bei einer Aufsichtsbehörde zu.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Recht auf Datenübertragbarkeit</h3>
              <p className="mb-3">
                Sie haben das Recht, Daten, die wir auf Grundlage unserer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Auskunft, Berichtigung und Löschung</h3>
              <p className="mb-3">
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-black border-b pb-2 pt-4">Plugins und Tools</h2>
              
              <h3 className="font-bold text-base text-black mt-4 mb-1">YouTube</h3>
              <p className="mb-3">
                Diese Website bindet Videos der Website YouTube ein. Betreiber der Website ist die Google Ireland Limited („Google“). Weitere Informationen finden Sie unter: <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noreferrer" className="underline text-blue-700">https://policies.google.com/privacy?hl=de</a>.
              </p>

              <h3 className="font-bold text-base text-black mt-4 mb-1">Google Fonts</h3>
              <p className="mb-3">
                Diese Seite nutzt Google Fonts. Weitere Informationen unter <a href="https://developers.google.com/fonts/faq" target="_blank" rel="noreferrer" className="underline text-blue-700">https://developers.google.com/fonts/faq</a>.
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 text-xs text-zinc-500">
              Quelle: <a href="https://www.e-recht24.de" target="_blank" rel="noreferrer" className="underline">e-recht24.de</a>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors font-medium text-sm shadow-md"
          >
            <ArrowLeft className="w-4 h-4" /> Zurück zur Startseite
          </button>
        </div>
      )}

      {/* Footer Bar (Instagram left, Impressum & Datenschutz right) */}
      <footer className="w-full bg-[#ede8dc]/85 backdrop-blur-md border-t border-zinc-300 py-3 px-6 z-30 shrink-0 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm font-medium text-zinc-700">
          <div className="flex items-center gap-2">
            <a
              href="https://instagram.com/aufdenletztenblick"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-colors text-xs shadow-sm"
              aria-label="Instagram @aufdenletztenblick"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span>@aufdenletztenblick</span>
            </a>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setCurrentPage('impressum')}
              className="hover:text-black transition-colors underline underline-offset-4 cursor-pointer"
            >
              Impressum
            </button>
            <button
              onClick={() => setCurrentPage('datenschutz')}
              className="hover:text-black transition-colors underline underline-offset-4 cursor-pointer"
            >
              Datenschutzerklärung
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
