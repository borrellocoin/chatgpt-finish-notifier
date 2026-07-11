/**
 * ChatGPT Finish Notifier
 *
 * Content script iniettato su https://chatgpt.com/*
 * Rileva l'inizio e la fine della generazione di una risposta tramite
 * MutationObserver (nessun polling) e riproduce un suono una sola volta
 * al termine di ogni risposta.
 */

(function () {
  "use strict";

  const LOG_PREFIX = "[ChatGPT Finish Notifier]";
  const END_CONFIRM_MS = 150;

  // API WebExtension (Firefox usa `browser`, Chrome usa `chrome`)
  const runtime = typeof browser !== "undefined" ? browser : chrome;

  // ---------------------------------------------------------------------------
  // Stato
  // ---------------------------------------------------------------------------

  /** true mentre ChatGPT sta generando una risposta */
  let isGenerating = false;

  /** evita di riprodurre il suono due volte per la stessa risposta */
  let soundPlayed = false;

  /** elemento audio riutilizzato */
  let audioElement = null;

  /** timer per confermare la fine (evita falsi positivi DOM) */
  let endConfirmTimer = null;

  /** evita controlli ridondanti nello stesso frame */
  let checkScheduled = false;

  // ---------------------------------------------------------------------------
  // Selettori multipli per resistere a piccoli cambiamenti del DOM
  // ---------------------------------------------------------------------------

  const STOP_BUTTON_SELECTORS = [
    'button[aria-label="Stop generating"]',
    'button[aria-label*="Stop generat"]',
    'button[data-testid="stop-button"]',
    'button[aria-label*="停止"]',
    'button[aria-label*="中止"]',
  ];

  const STREAMING_SELECTORS = [
    '[data-message-author-role="assistant"] .result-streaming',
    'section[data-turn="assistant"] .result-streaming',
    '.result-streaming',
  ];

  const ACTIVITY_SELECTORS = [
    '.result-streaming[aria-busy="true"]',
    '[aria-busy="true"] .result-streaming',
    '[data-testid*="thinking"]',
    '[data-testid*="reasoning"]',
  ];

  const STOP_LABEL_PATTERN = /stop\s*(generat|stream|ping)|停止|中止/i;

  // ---------------------------------------------------------------------------
  // Utilità DOM
  // ---------------------------------------------------------------------------

  /**
   * Verifica se un elemento è visibile e interattivo nella pagina.
   */
  function isVisible(element) {
    if (!element || !element.isConnected) {
      return false;
    }

    const style = window.getComputedStyle(element);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      Number(style.opacity) === 0
    ) {
      return false;
    }

    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  /**
   * Restituisce true se esiste almeno un indicatore affidabile di generazione.
   */
  function isGenerationActive() {
    // 1) Pulsante "Stop generating" (indicatore principale)
    for (const selector of STOP_BUTTON_SELECTORS) {
      for (const button of document.querySelectorAll(selector)) {
        if (isVisible(button)) {
          return true;
        }
      }
    }

    // 2) Fallback: etichette dei pulsanti visibili
    for (const button of document.querySelectorAll("button")) {
      const label =
        button.getAttribute("aria-label") || button.textContent || "";
      if (STOP_LABEL_PATTERN.test(label) && isVisible(button)) {
        return true;
      }
    }

    // 3) Classe result-streaming sulle risposte dell'assistente
    for (const selector of STREAMING_SELECTORS) {
      for (const element of document.querySelectorAll(selector)) {
        if (isVisible(element)) {
          return true;
        }
      }
    }

    // 4) Indicatori di attività (thinking, reasoning, aria-busy)
    for (const selector of ACTIVITY_SELECTORS) {
      for (const element of document.querySelectorAll(selector)) {
        if (isVisible(element)) {
          return true;
        }
      }
    }

    return false;
  }

  // ---------------------------------------------------------------------------
  // Audio
  // ---------------------------------------------------------------------------

  /**
   * Riproduce ding.mp3 una sola volta.
   */
  function playNotificationSound() {
    try {
      if (!audioElement) {
        const soundUrl = runtime.getURL("audio/ding.mp3");
        audioElement = new Audio(soundUrl);
      }

      audioElement.currentTime = 0;
      const playPromise = audioElement.play();

      if (playPromise) {
        playPromise.catch((error) => {
          console.debug(LOG_PREFIX, "Riproduzione audio bloccata:", error.message);
        });
      }
    } catch (error) {
      console.debug(LOG_PREFIX, "Errore durante la riproduzione:", error.message);
    }
  }

  // ---------------------------------------------------------------------------
  // Macchina a stati
  // ---------------------------------------------------------------------------

  /**
   * Gestisce le transizioni inizio/fine generazione.
   */
  function onGenerationStarted() {
    if (endConfirmTimer) {
      clearTimeout(endConfirmTimer);
      endConfirmTimer = null;
    }

    // Nuova risposta: reset automatico dello stato
    if (!isGenerating) {
      soundPlayed = false;
    }

    isGenerating = true;
  }

  /**
   * Conferma la fine della generazione dopo una breve pausa,
   * per ignorare mutazioni DOM transitorie.
   */
  function scheduleGenerationEnd() {
    if (endConfirmTimer) {
      return;
    }

    endConfirmTimer = setTimeout(() => {
      endConfirmTimer = null;

      // Se nel frattempo è ripartita una generazione, non fare nulla
      if (isGenerationActive()) {
        return;
      }

      if (!isGenerating || soundPlayed) {
        isGenerating = false;
        return;
      }

      isGenerating = false;
      soundPlayed = true;
      playNotificationSound();
      console.debug(LOG_PREFIX, "Generazione completata: suono riprodotto.");
    }, END_CONFIRM_MS);
  }

  /**
   * Valuta lo stato corrente e aggiorna la macchina a stati.
   */
  function evaluateGenerationState() {
    const active = isGenerationActive();

    if (active) {
      onGenerationStarted();
      return;
    }

    if (isGenerating) {
      scheduleGenerationEnd();
    }
  }

  /**
   * Raggruppa più mutazioni DOM in un singolo controllo per frame.
   */
  function scheduleCheck() {
    if (checkScheduled) {
      return;
    }

    checkScheduled = true;
    requestAnimationFrame(() => {
      checkScheduled = false;
      evaluateGenerationState();
    });
  }

  // ---------------------------------------------------------------------------
  // MutationObserver
  // ---------------------------------------------------------------------------

  function startObserver() {
    const observer = new MutationObserver(() => {
      scheduleCheck();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "aria-label",
        "aria-busy",
        "class",
        "data-testid",
        "hidden",
        "disabled",
        "style",
      ],
    });

    // Controllo iniziale (es. pagina già in generazione al caricamento)
    scheduleCheck();
  }

  // ---------------------------------------------------------------------------
  // Avvio
  // ---------------------------------------------------------------------------

  function init() {
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", init, { once: true });
      return;
    }

    console.info(LOG_PREFIX, "Attivo su", location.href);
    startObserver();
  }

  init();
})();
