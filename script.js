const planButtons = document.querySelectorAll("[data-plan]");
const selectedPlan = document.querySelector("#selected-plan");
const buyLink = document.querySelector("#buy-link");
const freeVersionLink = document.querySelector("#free-version-link");
const languageToggle = document.querySelector("#language-toggle");
const themeToggle = document.querySelector("#theme-toggle");
const waitlistModal = document.querySelector("#waitlist-modal");
const waitlistClose = document.querySelector("#waitlist-close");
const waitlistDismiss = document.querySelector("#waitlist-dismiss");
const waitlistPlanCopy = document.querySelector("#waitlist-plan-copy");
const emailPromptModal = document.querySelector("#email-prompt-modal");
const emailPromptClose = document.querySelector("#email-prompt-close");
const emailPromptDismiss = document.querySelector("#email-prompt-dismiss");
const cookieBanner = document.querySelector("#cookie-banner");
const cookieAcknowledge = document.querySelector("#cookie-acknowledge");
const revealElements = document.querySelectorAll(".reveal");

const cookieNoticeKey = "trendbot-cookie-notice-seen";
const emailPromptKey = "trendbot-email-prompt-seen";
const languageKey = "trendbot-language";
const themeKey = "trendbot-theme";

let currentLanguage = localStorage.getItem(languageKey) || "sv";

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
});

if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

const translations = {
  sv: {
    freeVersionLink: "Prova vår gratisversion",
    newsLink: "Nyheter",
    seePlans: "Se paket",
    heroEyebrow: "Sluta posta för sent",
    heroTitle: "Få reda på de största trenderna först.",
    heroSublede: "Medan intresset fortfarande är som störst.",
    heroLede: "De flesta ser trenden när den redan är gammal. TrendBot hjälper dig upptäcka vad som växer snabbast just nu så att du kan agera tidigare, välja bättre vinkel och posta medan intresset fortfarande stiger.",
    heroCta: "Säkra din åtkomst",
    trust1: "Se vilka ämnen som exploderar innan de blir uttjatade",
    trust2: "Slipp gissa vad som är värt att posta idag",
    trust3: "Agera snabbare än konton som alltid kommer för sent",
    panelLabel: "Det du vill veta först",
    panelTitle: "Redo att agera",
    trendTitle1: "Vem hakar på?",
    trendCopy1: "27 omnämnanden, 2 källor, poäng 100.0 och direkt länk till ämnet.",
    trendTitle2: "Hetaste omnämnandena senaste 60 min",
    trendCopy2: "Se vad som tar fart nu, inte vad alla redan hunnit prata sönder.",
    trendTitle3: "Post AI med nivåstyrd kvot",
    trendCopy3: "Få snabb riktning för vad du ska posta när du inte har råd att tveka.",
    speedLabel: "Byggt för fart",
    speedCopy: "nivåer för team som vill agera snabbare utan mer manuellt jobb",
    problemEyebrow: "Problemet",
    problemTitle: "Om du ser trenden för sent är den redan mindre värd",
    problemCard1Title: "Du tappar timing",
    problemCard1Copy: "När du måste leta mellan flera källor hinner intresset svalna innan du ens vet vad du borde agera på.",
    problemCard2Title: "Du gissar för mycket",
    problemCard2Copy: "Utan tydliga signaler blir det lätt att posta något som känns okej men inte träffar när det verkligen gäller.",
    problemCard3Title: "Du jobbar långsammare än nödvändigt",
    problemCard3Copy: "Ju mer tid som går till research, desto mindre tid återstår för att faktiskt publicera något medan momentum finns kvar.",
    solutionEyebrow: "Lösningen",
    solutionTitle: "TrendBot samlar signalerna först så att du kan agera medan andra fortfarande letar",
    solutionCard1Title: "Se de största trenderna först",
    solutionCard1Copy: "Dagens topp 10 och hetaste omnämnandena visar direkt vad som växer snabbast så att du kan prioritera rätt på några minuter.",
    solutionCard2Title: "Välj rätt vinkel snabbare",
    solutionCard2Copy: "Kategorier på uppgång, ämneskluster, Vad Folk Tycker, trendgrafer, senaste observationer och daglig utveckling ger dig kontexten som gör att du slipper posta på chans.",
    solutionCard3Title: "Gå från signal till post utan friktion",
    solutionCard3Copy: "När signalen redan är sorterad blir det enklare att fatta beslut snabbt och publicera innan fönstret stängs.",
    pricingEyebrow: "Priser",
    pricingTitle: "Välj nivån som hjälper dig agera snabbare redan idag",
    planStart: "Start",
    startFeature1: "För dig som vill sluta missa uppenbara trendlägen",
    startFeature2: "Dagens topp 10 och hetaste omnämnandena",
    startFeature3: "Ämnesvyn och Sverigefilter",
    startFeature4: "Post AI: 1 snabb fråga per dag",
    chooseStart: "Välj Start",
    mostChosen: "Mest vald",
    planPro: "Pro",
    proFeature1: "För team som vill ligga före oftare",
    proFeature2: "Bilder och Global / Amerika",
    proFeature3: "Avancerade analyskort och djupare kontext",
    proFeature4: "Post AI: 5 frågor per dag",
    choosePro: "Välj Pro",
    howEyebrow: "Så fungerar det",
    howTitle: "Fyra steg från sen reaktion till snabbare publicering",
    step1Title: "Upptäck det tidigt",
    step1Copy: "Börja med Dagens topp 10 och hetaste omnämnandena för att se vad som tar fart innan det känns uppenbart för alla andra.",
    step2Title: "Förstå varför det rör sig",
    step2Copy: "Lås upp fler scopes, Bilder och djupare analyskort när du behöver mer än bara en rubrik för att fatta rätt beslut.",
    step3Title: "Bestäm vad du ska posta",
    step3Copy: "Använd Post AI för att få snabb riktning när du vill gå från trend till innehåll utan att fastna i tvekan.",
    step4Title: "Publicera medan det fortfarande är hett",
    step4Copy: "När researchen redan är gjord kan du publicera snabbare, få bättre timing och ta mer av räckvidden medan den finns.",
    nextEyebrow: "Ta nästa steg",
    nextTitle: "Välj din nivå och säkra snabbare tillgång till rätt signaler",
    nextCopy: "När du väl har rätt signaler i tid blir det enklare att posta med bättre timing, mindre gissning och högre tempo.",
    selectedPlanLabel: "Vald plan",
    buyButton: "Fortsätt och köp",
    footerCopy: "© 2026 TrendBot. Alla rättigheter förbehållna.",
    privacyLink: "Integritetspolicy",
    cookiesLink: "Cookies",
    cookieTitle: "Vi använder cookies",
    cookieIntro: "Vi använder endast enkel lokal lagring för att komma ihåg att du har stängt den här informationsbannern. Läs mer i vår",
    cookiePolicyWord: "cookiepolicy",
    cookieAnd: "och",
    privacyWord: "integritetspolicy",
    cookieButton: "Okej",
    waitlistEyebrow: "Hoppsan...",
    waitlistTitle: "Betalfunktionerna fungerar inte just nu.",
    waitlistDescription: "Vi öppnar köp snart. Gå med i emaillistan så får du reda på direkt när vi släpper betalning, öppnar fler platser och gör dashboarden tillgänglig för fler.",
    waitlistJoin: "Gå med i emaillistan",
    closeButton: "Stäng",
    emailEyebrow: "Missa inte nästa steg",
    emailTitle: "Gå med i emaillistan för nästa uppdateringar.",
    emailDescription: "Få reda på när nya funktioner, fler platser och nästa version av TrendBot släpps.",
    emailJoin: "Gå med i emaillistan",
    notNow: "Inte nu",
  },
  en: {
    freeVersionLink: "Try our free version",
    newsLink: "News",
    seePlans: "See plans",
    heroEyebrow: "Stop posting too late",
    heroTitle: "Spot the biggest trends first.",
    heroSublede: "While interest is still at its peak.",
    heroLede: "Most people notice the trend when it is already old news. TrendBot helps you discover what is growing fastest right now so you can act earlier, pick a better angle, and post while interest is still rising.",
    heroCta: "Secure your access",
    trust1: "See which topics are exploding before they get overused",
    trust2: "Stop guessing what is worth posting today",
    trust3: "Move faster than accounts that always arrive too late",
    panelLabel: "What you want to know first",
    panelTitle: "Ready to act",
    trendTitle1: "Who's joining in?",
    trendCopy1: "27 mentions, 2 sources, score 100.0, and a direct link to the topic.",
    trendTitle2: "Hottest mentions in the last 60 min",
    trendCopy2: "See what is taking off now, not what everyone has already over-discussed.",
    trendTitle3: "Post AI with a tiered quota",
    trendCopy3: "Get quick direction on what to post when you cannot afford to hesitate.",
    speedLabel: "Built for speed",
    speedCopy: "tiers for teams that want to move faster without more manual work",
    problemEyebrow: "The problem",
    problemTitle: "If you spot the trend too late, it is already worth less",
    problemCard1Title: "You lose timing",
    problemCard1Copy: "When you have to search across multiple sources, interest cools down before you even know what to act on.",
    problemCard2Title: "You guess too much",
    problemCard2Copy: "Without clear signals, it is easy to publish something that feels okay but misses when timing matters most.",
    problemCard3Title: "You move slower than necessary",
    problemCard3Copy: "The more time that goes into research, the less time is left to publish while momentum is still there.",
    solutionEyebrow: "The solution",
    solutionTitle: "TrendBot gathers the signals first so you can act while others are still searching",
    solutionCard1Title: "See the biggest trends first",
    solutionCard1Copy: "The daily top 10 and hottest mentions instantly show what is growing fastest so you can prioritize the right moves in minutes.",
    solutionCard2Title: "Pick the right angle faster",
    solutionCard2Copy: "Rising categories, topic clusters, public sentiment, trend graphs, recent observations, and daily movement give you the context you need to stop posting on guesswork.",
    solutionCard3Title: "Go from signal to post without friction",
    solutionCard3Copy: "When the signal is already sorted, it becomes easier to decide quickly and publish before the window closes.",
    pricingEyebrow: "Pricing",
    pricingTitle: "Choose the tier that helps you move faster today",
    planStart: "Start",
    startFeature1: "For you if you want to stop missing obvious trend opportunities",
    startFeature2: "Daily top 10 and hottest mentions",
    startFeature3: "Topic view and Sweden filter",
    startFeature4: "Post AI: 1 quick question per day",
    chooseStart: "Choose Start",
    mostChosen: "Most chosen",
    planPro: "Pro",
    proFeature1: "For teams that want to stay ahead more often",
    proFeature2: "Images and Global / America",
    proFeature3: "Advanced analysis cards and deeper context",
    proFeature4: "Post AI: 5 questions per day",
    choosePro: "Choose Pro",
    howEyebrow: "How it works",
    howTitle: "Four steps from late reaction to faster publishing",
    step1Title: "Discover it early",
    step1Copy: "Start with the daily top 10 and hottest mentions to see what is taking off before it feels obvious to everyone else.",
    step2Title: "Understand why it is moving",
    step2Copy: "Unlock more scopes, Images, and deeper analysis cards when you need more than a headline to make the right call.",
    step3Title: "Decide what to post",
    step3Copy: "Use Post AI to get quick direction when you want to go from trend to content without getting stuck in hesitation.",
    step4Title: "Publish while it is still hot",
    step4Copy: "When the research is already done, you can publish faster, get better timing, and capture more reach while it is still there.",
    nextEyebrow: "Take the next step",
    nextTitle: "Choose your tier and secure faster access to the right signals",
    nextCopy: "Once you have the right signals in time, it becomes easier to post with better timing, less guesswork, and more speed.",
    selectedPlanLabel: "Selected plan",
    buyButton: "Continue to buy",
    footerCopy: "© 2026 TrendBot. All rights reserved.",
    privacyLink: "Privacy policy",
    cookiesLink: "Cookies",
    cookieTitle: "We use cookies",
    cookieIntro: "We only use simple local storage to remember that you closed this information banner. Read more in our",
    cookiePolicyWord: "cookie policy",
    cookieAnd: "and",
    privacyWord: "privacy policy",
    cookieButton: "Okay",
    waitlistEyebrow: "Oops...",
    waitlistTitle: "Payment is not available right now.",
    waitlistDescription: "We are opening checkout soon. Join the email list to hear right away when payments go live, more spots open, and the dashboard becomes available to more people.",
    waitlistJoin: "Join the email list",
    closeButton: "Close",
    emailEyebrow: "Do not miss the next step",
    emailTitle: "Join the email list for the next updates.",
    emailDescription: "Be the first to hear when new features, more spots, and the next version of TrendBot are released.",
    emailJoin: "Join the email list",
    notNow: "Not now",
  },
};

const setSelectedPlan = (plan) => {
  if (!selectedPlan || !buyLink) {
    return;
  }

  selectedPlan.textContent = plan;
  buyLink.dataset.plan = plan;

  if (waitlistPlanCopy) {
    waitlistPlanCopy.textContent =
      currentLanguage === "en" ? `You selected ${plan}.` : `Du har valt ${plan}.`;
  }
};

const applyTranslations = (language) => {
  const dictionary = translations[language] || translations.sv;
  const elements = document.querySelectorAll("[data-i18n]");

  for (const element of elements) {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  }

  document.documentElement.lang = language;

  if (languageToggle) {
    languageToggle.setAttribute(
      "aria-label",
      language === "sv" ? "Switch to English" : "Byt till svenska"
    );
    languageToggle.setAttribute(
      "title",
      language === "sv" ? "Switch to English" : "Byt till svenska"
    );
    languageToggle.classList.toggle("is-active", language === "en");
  }

  if (themeToggle) {
    const dark = document.body.classList.contains("dark-mode");
    const label = dark
      ? language === "sv"
        ? "Byt till ljust läge"
        : "Switch to light mode"
      : language === "sv"
        ? "Byt till mörkt läge"
        : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }
};

const setLanguage = (language) => {
  currentLanguage = language;
  localStorage.setItem(languageKey, language);
  applyTranslations(language);
  setSelectedPlan(selectedPlan?.dataset.planLabel || selectedPlan?.textContent?.trim() || "Pro");
};

const applyTheme = (theme) => {
  document.body.classList.toggle("dark-mode", theme === "dark");
  if (themeToggle) {
    themeToggle.classList.toggle("is-active", theme === "dark");
  }
  applyTranslations(currentLanguage);
};

if (freeVersionLink) {
  const freeVersionUrl = "https://gratis.trendbot.se";

  freeVersionLink.href = freeVersionUrl;
  freeVersionLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = freeVersionUrl;
  });
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "sv" ? "en" : "sv");
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode")
      ? "light"
      : "dark";
    localStorage.setItem(themeKey, nextTheme);
    applyTheme(nextTheme);
  });
}

if (buyLink && buyLink.textContent?.includes("Fortsätt")) {
  buyLink.setAttribute("aria-label", "Fortsätt till köp av vald TrendBot-plan");
}

for (const button of planButtons) {
  button.addEventListener("click", () => {
    const plan = button.dataset.plan || "Pro";
    if (selectedPlan) {
      selectedPlan.dataset.planLabel = plan;
    }
    setSelectedPlan(plan);
  });
}

const openWaitlistModal = () => {
  if (!waitlistModal) {
    return;
  }

  waitlistModal.classList.add("is-open");
  waitlistModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

const closeWaitlistModal = () => {
  if (!waitlistModal) {
    return;
  }

  waitlistModal.classList.remove("is-open");
  waitlistModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

const openEmailPromptModal = () => {
  if (!emailPromptModal || localStorage.getItem(emailPromptKey)) {
    return;
  }

  emailPromptModal.classList.add("is-open");
  emailPromptModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

const closeEmailPromptModal = () => {
  if (!emailPromptModal) {
    return;
  }

  emailPromptModal.classList.remove("is-open");
  emailPromptModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  localStorage.setItem(emailPromptKey, "seen");
};

if (buyLink) {
  const initialPlan = selectedPlan?.textContent?.trim() || "Pro";
  if (selectedPlan) {
    selectedPlan.dataset.planLabel = initialPlan;
  }
  setSelectedPlan(initialPlan);

  buyLink.addEventListener("click", (event) => {
    event.preventDefault();
    openWaitlistModal();
  });
}

if (waitlistClose) {
  waitlistClose.addEventListener("click", closeWaitlistModal);
}

if (waitlistDismiss) {
  waitlistDismiss.addEventListener("click", closeWaitlistModal);
}

if (waitlistModal) {
  waitlistModal.addEventListener("click", (event) => {
    if (event.target === waitlistModal) {
      closeWaitlistModal();
    }
  });
}

if (emailPromptClose) {
  emailPromptClose.addEventListener("click", closeEmailPromptModal);
}

if (emailPromptDismiss) {
  emailPromptDismiss.addEventListener("click", closeEmailPromptModal);
}

if (emailPromptModal) {
  emailPromptModal.addEventListener("click", (event) => {
    if (event.target === emailPromptModal) {
      closeEmailPromptModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && waitlistModal?.classList.contains("is-open")) {
    closeWaitlistModal();
  }

  if (event.key === "Escape" && emailPromptModal?.classList.contains("is-open")) {
    closeEmailPromptModal();
  }
});

const showCookieBanner = () => {
  if (!cookieBanner) {
    return;
  }

  cookieBanner.classList.add("is-visible");
  cookieBanner.setAttribute("aria-hidden", "false");
};

const hideCookieBanner = () => {
  if (!cookieBanner) {
    return;
  }

  cookieBanner.classList.remove("is-visible");
  cookieBanner.setAttribute("aria-hidden", "true");
};

const acknowledgeCookieBanner = () => {
  localStorage.setItem(cookieNoticeKey, "seen");
  hideCookieBanner();
};

if (cookieBanner && !localStorage.getItem(cookieNoticeKey)) {
  showCookieBanner();
}

if (cookieAcknowledge) {
  cookieAcknowledge.addEventListener("click", acknowledgeCookieBanner);
}

if (revealElements.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  for (const element of revealElements) {
    revealObserver.observe(element);
  }
}

if (emailPromptModal && !localStorage.getItem(emailPromptKey)) {
  window.setTimeout(() => {
    if (!waitlistModal?.classList.contains("is-open")) {
      openEmailPromptModal();
    }
  }, 10000);
}

applyTheme(localStorage.getItem(themeKey) || "light");
applyTranslations(currentLanguage);
