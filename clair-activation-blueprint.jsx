import { useState, useRef, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');`;

const lessons = [
  {
    id: 0, title: "Welcome to the Blueprint", dur: "6 min", videoUrl: "https://www.loom.com/share/85e52bf70ae84fc1ac8d5dfc2bc9d285",
    desc: "Understand what the Clair Activation Blueprint is, why it matters right now, and exactly what you will walk away with. This is the foundation everything else builds on.",
    takeaways: [
      "The clairs are not a belief system — they are channels. You are not here to decide whether intuition exists. You are here to learn how yours specifically works and how to use it on purpose.",
      "Most people at this stage of the journey are receiving guidance accidentally — it shows up randomly, and they trust it sometimes but not consistently. This blueprint changes that.",
      "By the end of this course you will have identified your dominant clair through a full assessment, understand the specific language it speaks, have a discernment framework for signal vs. noise, and a 7-day daily practice to begin building a consistent relationship with your channel.",
      "The four clairs are Clairvoyance (clear seeing), Claircognizance (clear knowing), Clairsentience (clear feeling), and Clairaudience (clear hearing). Each one is a distinct channel — none is more advanced or more powerful than the others.",
      "You likely have one dominant channel and one or two supporting channels. The dominant channel is the one that has been active your whole life, often without you realising it was something specific. This course helps you name it, understand it, and begin working with it intentionally."
    ],
    actions: [
      "Approach this with curiosity rather than certainty. Even if you think you already know your dominant clair, the full assessment at the end often reveals something more nuanced.",
      "Have a journal or notes app open as you move through each lesson. Some of the reflection prompts will generate insights worth capturing.",
      "Commit to completing all lessons before taking the clair assessment — the teaching in each lesson primes your ability to answer the assessment questions accurately."
    ]
  },
  {
    id: 1, title: "The Four Clairs Explained", dur: "9 min", videoUrl: "https://www.loom.com/share/dbf133354ecf4fea9648e324c7d09051",
    desc: "A detailed breakdown of each of the four channels — what they are, how they work, and what makes each distinct. This is your reference map for everything that follows.",
    takeaways: [
      "Clairvoyance (clear seeing) receives information through inner vision — mental images, symbols, colours, and visual impressions. These can arrive as quick flashes or held scenes. Clairvoyants often notice repeating symbols in the world around them and find that colour carries meaning.",
      "Claircognizance (clear knowing) receives information as direct, complete knowing — no logical steps, no prior knowledge required. Information arrives whole. Claircognizants often know things about people or situations without being able to explain how. The knowing is neutral, certain, and effortless.",
      "Clairsentience (clear feeling) receives information through the body and emotional field. Physical sensations, gut feelings, empathic impressions, and energy awareness are all channels of information. Clairsentients often absorb the emotional states of people around them and experience their environment through physical sensation.",
      "Clairaudience (clear hearing) receives information through inner sound — words, phrases, tones, music, or a quiet internal voice. Guidance may feel like a thought that has a distinctly different quality or tone from ordinary mental chatter. It often arrives at the threshold of waking or sleep.",
      "A critical distinction: the clairs are not chosen. You do not decide which channel is dominant — you discover it by noticing what has already been consistently active for you. This is recognition work, not construction work.",
      "Claircognizance and Clairsentience are by far the most common dominant channels, yet receive the least attention. If you have always known things without knowing how, or felt your environment in your body before your mind registered it — those are channels, not quirks."
    ],
    actions: [
      "Use the interactive explorer above to read each clair's description in full. Notice which one produces a feeling of recognition — a quiet 'that's me.'",
      "Identify which channel description made you think 'that's always been me' — write it down along with a specific example from your own life.",
      "Notice if there is a second channel that also resonates. Most people have a primary and a supporting channel working together."
    ]
  },
  {
    id: 2, title: "How Your Channel Communicates", dur: "12 min", videoUrl: "https://www.loom.com/share/638837c4eb214c338bc8b30e518ee052",
    desc: "Identifying your clair is only the beginning. This lesson teaches you the specific texture, quality, and patterns of genuine guidance — so you can start recognising it in real time.",
    takeaways: [
      "Every clair has a specific signature — a quality that distinguishes genuine guidance from mental noise, emotional reactivity, or absorbed energy from others. Learning that signature is the core skill this lesson builds.",
      "Genuine guidance across all four clairs shares certain qualities: it arrives without effort, the tone is neutral rather than urgent or fearful, it is patient and will repeat, and it is specific rather than vague.",
      "For Claircognizance: the knowing arrives complete and whole, often mid-task during mundane activity. It has a different texture from regular thought — quieter, more certain, carrying no emotional charge. The mind's immediate response is often to question it, which is the first signal something real just landed.",
      "For Clairsentience: the body responds before the mind registers. Goosebumps, a gut drop, warmth in the chest, sudden unexplained emotion — all potential signal. The key distinction is learning to tell the difference between your own field and what you have absorbed from your environment.",
      "For Clairvoyance: images arrive before interpretation. The visual impression comes first — meaning follows, sometimes much later. Practising logging the image exactly as it arrived, before attempting to understand it, builds channel clarity significantly.",
      "For Clairaudience: genuine guidance arrives in words or phrases that feel distinct from ordinary inner dialogue — often more precise, sometimes with a slightly different tone. Songs that loop with unusual persistence often carry information worth examining."
    ],
    actions: [
      "Using the channel guide in the interactive section above, identify the three specific markers that indicate your dominant clair is active and clear.",
      "Write a reflection: describe a moment when you received guidance through your channel and note what made it feel different from ordinary thought or emotion.",
      "For the next 48 hours, practise noticing whenever you receive something through your channel — without acting on it or analysing it. Just notice and log."
    ]
  },
  {
    id: 3, title: "Signal vs. Noise", dur: "7 min", videoUrl: "https://www.loom.com/share/f781dbf55a6f4496b1e22ea6ea04c262",
    desc: "The most practical lesson in this course. A four-question discernment framework to distinguish genuine intuitive signal from fear, mental chatter, and absorbed energy — in real time.",
    takeaways: [
      "The ability to distinguish signal from noise is developed by accumulating a track record — logging what arrives, noting when you followed it and what happened, and reviewing over time. Trust is built through evidence, not through deciding to trust.",
      "The four discernment questions: Did it arrive without effort? Is the tone neutral rather than urgent or fearful? Has it repeated across different contexts? And is it actually yours — or did you absorb it from someone or somewhere else?",
      "The effort question is the most immediately useful. Genuine guidance is not generated through focus or concentration. You do not produce it — it appears. If you had to think your way to it, it is more likely the mind constructing an answer than the channel delivering one.",
      "The tone question is particularly important for clairsentients. Fear-based responses feel urgent and demanding. Intuitive guidance, even when delivering unwelcome information, tends to feel steady and clear.",
      "The repetition question is a longer-range tool. Real guidance is patient — it returns across different situations and days until you act on it. A thought that appears once and disappears is less reliable than one that keeps returning.",
      "The ownership question — 'is this mine?' — is the foundation of energetic discernment for clairsentients and anyone who works in high-contact environments."
    ],
    actions: [
      "Work through the discernment checklist in the interactive section above — apply it to a recent piece of guidance you received but were unsure about.",
      "Write a short reflection: what is a situation where you now recognise you were receiving signal but dismissed it as noise?",
      "For the next week, before acting on any intuitive information, run it through the four questions. You are building a discernment practice, not a filtering system."
    ]
  },
  {
    id: 4, title: "Developing Your Clairs Intentionally", dur: "5 min", videoUrl: "https://www.loom.com/share/61098c35c9744264a079cac07e92e200",
    desc: "How to move from receiving guidance passively and occasionally to calling it on purpose — consistently, reliably, and with growing confidence in what you receive.",
    takeaways: [
      "Intentional development means creating conditions where your channel can speak clearly — not forcing guidance to appear, but removing the interference that prevents it from being heard.",
      "The three most common forms of interference are: mental overcrowding (too much analysis, not enough stillness), energetic saturation (absorbing too much from others, particularly for clairsentients), and inconsistency (the channel responds to regular invitation — it learns to come when called).",
      "For Clairvoyance: intentional development focuses on softening rather than straining. The visual channel opens when you stop trying to see and simply allow. Practices that cultivate inner stillness — meditation, time in nature, creative expression — directly strengthen this channel.",
      "For Claircognizance: intentional development focuses on capture. The knowing arrives complete, but it is fragile in the first seconds. Keeping a record — a dedicated notebook, a voice memo habit — that you return to immediately when something lands is the single most effective development practice.",
      "For Clairsentience: intentional development focuses on discernment and clearing. Learning to distinguish your own energy from absorbed energy, and developing a regular practice of clearing your field, protects and clarifies the channel significantly.",
      "For Clairaudience: intentional development focuses on silence and trust. Creating regular windows of genuine quiet — away from sound, screens, and input — trains the channel to speak in ordinary life, not just in retreat."
    ],
    actions: [
      "Identify the single biggest interference pattern that affects your channel — overcrowding, energetic saturation, or inconsistency — and write one specific change you will make this week.",
      "Using the interactive section above, select your channel and read your specific development focus.",
      "Commit to one 5-minute daily practice this week that directly supports your channel's development. Write down what it is and when you will do it."
    ]
  },
  {
    id: 5, title: "Your 7-Day Activation Practice", dur: "7 min", videoUrl: "https://www.loom.com/share/b850365b24eb44288939846b9d8e8079",
    desc: "Your daily practice for the next 7 days. A simple, repeatable 4-step process adapted for your dominant clair — designed to move you from receiving guidance accidentally to calling it on purpose.",
    takeaways: [
      "The goal of the 7-day practice is not dramatic experiences. It is to establish a consistent, deliberate relationship with your channel — so guidance becomes reliable and intentional rather than random and surprising.",
      "The four-step foundation practice: Open the channel with a clear internal intention. Ask one specific, real question. Receive and record what arrives without immediately analysing it. Close the practice and review your notes later — not immediately.",
      "Step 3 varies by channel: Clairvoyants soften their gaze and allow images to appear without reaching. Claircognizants let go of the question completely and do something simple — the knowing arrives in the space of not-trying. Clairsentients bring awareness into the body and track physical shifts. Clairaudients create actual silence and listen for words that arise with a different quality.",
      "The review practice at the end of 7 days is as important as the daily sessions. Look across all seven entries: what repeated? What arrived that you did not expect? Where did your channel speak most clearly? This is how you build a personal map of your specific channel.",
      "Consistency matters more than intensity. 7 minutes of genuine presence daily will build more channel clarity than an occasional long session. The channel responds to regular invitation.",
      "Share what you receive in the community. Articulating how your channel speaks is the bridge between personal practice and being able to share your gifts with others."
    ],
    actions: [
      "Complete the full clair assessment after this lesson — it will confirm your dominant channel and give you your personalised result.",
      "Set a specific daily time for your 7-day practice. Same time each day if possible. The best time is the one you will actually do.",
      "Post in the community when you begin — share your dominant clair and your start date. Accountability accelerates results."
    ]
  }
];

const clairData = {
  p: {
    name: "Clairvoyance", sense: "Clear seeing", icon: "◈",
    color: "#7F77DD", light: "#EEEDFE", dark: "#3C3489", border: "#AFA9EC",
    desc: "Information arrives through inner vision — mental images, symbols, colours, and visual impressions. These may be quick flashes or held scenes, literal or symbolic. Clairvoyants often notice repeating visual patterns and symbols in the world around them.",
    how: "When your channel is active: impressions arise in your mind's eye before your intellect catches up. Images come first; meaning follows. Symbols repeat across unrelated contexts. Colour often carries specific information.",
    challenge: "Your growth edge is logging the image before interpreting it. Receive the visual exactly as it arrived and hold it without reaching for meaning immediately. The interpretation will come — often hours or days later.",
    practice: "After asking your question, soften your gaze or gently close your eyes. Do not try to see anything. Simply allow. Notice whatever appears in your mind's eye — images, colours, shapes, impressions. Record them exactly as they arrived, without interpretation.",
    develop: "Intentional development focuses on softening rather than straining. The visual channel opens when you stop trying to see and simply allow. Practices that cultivate inner stillness — meditation, time in nature, creative expression — directly strengthen this channel. Work with symbols intentionally: pull a card, notice a recurring image, and sit with it without immediately googling the meaning."
  },
  k: {
    name: "Claircognizance", sense: "Clear knowing", icon: "◉",
    color: "#D4537E", light: "#FBEAF0", dark: "#72243E", border: "#ED93B1",
    desc: "Information arrives as complete, whole knowing — without logical steps, reasoning, or prior knowledge. Claircognizants often know things about people, situations, and outcomes without being able to explain how. The knowing is neutral, certain, and effortless.",
    how: "When your channel is active: information arrives already formed. There is no 'I think' — only 'I know.' Downloads often come during mundane activity. The mind's immediate response is usually to question it — which is often the first signal that something real just landed.",
    challenge: "Your growth edge is acting on the knowing before the mind dismantles it. The download arrives complete. Your work is to capture it before the analysis begins and erodes it.",
    practice: "After asking your question, let go of it completely. Do something simple — make tea, walk slowly, wash something. Stop trying to receive. Notice when knowing appears — it will arrive in the space of not-trying. Write it down the moment it surfaces.",
    develop: "Intentional development focuses on capture. The knowing arrives complete but is fragile in the first seconds. A dedicated notebook or voice memo habit that you use immediately when something lands is the single most effective practice. Review your captures weekly — patterns emerge that build confidence in the channel."
  },
  s: {
    name: "Clairsentience", sense: "Clear feeling", icon: "◎",
    color: "#1D9E75", light: "#E1F5EE", dark: "#085041", border: "#5DCAA5",
    desc: "Information arrives through the body and emotional field — physical sensations, gut feelings, empathic impressions, and energy awareness. Clairsentients often absorb the emotional states of people around them and experience their environment through physical sensation before it registers mentally.",
    how: "When your channel is active: your body responds before your mind registers. Goosebumps, a gut drop, warmth in the chest, sudden unexplained emotion — these are potential signal. The key skill is learning to distinguish your own field from what you have absorbed from others.",
    challenge: "Your growth edge is energetic discernment — consistently identifying what belongs to you versus what you have taken on from your environment or another person. Regular clearing practices protect the clarity of your channel.",
    practice: "After asking your question, bring your full awareness into your body. Notice any physical shifts — warmth, pressure, expansion, contraction, emotional movement. Your body is responding to the question. Track what changes, where it is, and what quality it has. Record your physical experience, not your interpretation of it.",
    develop: "Intentional development focuses on discernment and clearing. Learning to distinguish your own energy from absorbed energy, and developing a regular practice of clearing your field, protects and clarifies the channel. Start each day with a simple check-in: scan your body and ask 'is this mine?' about any emotion or sensation present."
  },
  a: {
    name: "Clairaudience", sense: "Clear hearing", icon: "◌",
    color: "#534AB7", light: "#EEEDFE", dark: "#26215C", border: "#AFA9EC",
    desc: "Information arrives through inner sound — words, phrases, tones, music, or a quiet internal voice. Clairaudients may receive guidance as a thought that has a distinctly different quality or register from ordinary mental chatter. It often arrives at the threshold of waking or sleep.",
    how: "When your channel is active: words or phrases arise that feel distinct from your own inner dialogue — often more precise, sometimes with a different tone. Songs that loop with unusual persistence often carry information. Guidance may arrive as a single word or a complete sentence.",
    challenge: "Your growth edge is trusting that the voice you hear is guidance, not imagination. Begin treating every inner word as worth recording. Over time, review your notes — patterns emerge that confirm the channel is real and distinct from ordinary thinking.",
    practice: "After asking your question, create actual silence. Close your eyes. Listen — not for anything specific, but with open receptive attention. Notice words, phrases, or tones that arise with a different quality from ordinary thought. Write down the first words that come, without editing.",
    develop: "Intentional development focuses on silence and trust. Creating regular windows of genuine quiet — away from sound, screens, and input — trains the channel to speak in ordinary life, not just in retreat. Keep a 'heard it' log: any phrase, word, or inner statement that arrives with an unusual quality gets written down immediately."
  }
};

const quizQuestions = [
  {
    q: "When you have received strong intuitive guidance in the past, how did it most often arrive?",
    opts: [
      { text: "A sudden, complete knowing — it was just there, no steps", clair: "k" },
      { text: "A physical sensation or shift in my body — I felt it before I understood it", clair: "s" },
      { text: "A mental image, symbol, or visual impression appeared", clair: "p" },
      { text: "A word, phrase, or internal voice that was distinct from my usual thoughts", clair: "a" }
    ]
  },
  {
    q: "You walk into a room full of people you have never met. Before anyone speaks, what happens for you?",
    opts: [
      { text: "I immediately absorb the emotional atmosphere — it lands in my body", clair: "s" },
      { text: "I just know things about the dynamics or people, without being told", clair: "k" },
      { text: "I get visual impressions or flashes about people or the space", clair: "p" },
      { text: "I pick up on tones, sounds, or a kind of inner narration about what I am sensing", clair: "a" }
    ]
  },
  {
    q: "Think of a time you received strong intuitive guidance and ignored it. How did that guidance originally arrive?",
    opts: [
      { text: "A physical sensation — something in my gut, chest, or body that I dismissed", clair: "s" },
      { text: "A knowing I couldn't explain that I talked myself out of", clair: "k" },
      { text: "An image or visual impression I second-guessed the meaning of", clair: "p" },
      { text: "An inner voice or phrase I told myself was just my imagination", clair: "a" }
    ]
  },
  {
    q: "In your everyday life, which of these happens most naturally — without you trying?",
    opts: [
      { text: "Insights or answers to problems appear out of nowhere, often mid-task", clair: "k" },
      { text: "I feel the energy of spaces, objects, or people the moment I encounter them", clair: "s" },
      { text: "I notice symbols, signs, or visuals that seem to carry meaning beyond the obvious", clair: "p" },
      { text: "I receive words or phrases internally that feel like they come from somewhere other than me", clair: "a" }
    ]
  },
  {
    q: "When you are with someone who is upset or in pain, what typically happens for you?",
    opts: [
      { text: "I feel their emotion in my own body — sometimes it's hard to know where they end and I begin", clair: "s" },
      { text: "I suddenly know what they need or what is really going on, without them telling me", clair: "k" },
      { text: "I see something — an image, a colour, or a visual that tells me something about them", clair: "p" },
      { text: "I hear words, a tone, or an inner statement that speaks to what they are experiencing", clair: "a" }
    ]
  },
  {
    q: "How does your intuition most commonly get blocked or interfered with?",
    opts: [
      { text: "My mind immediately questions or deconstructs the knowing — 'how could I possibly know that?'", clair: "k" },
      { text: "I absorb so much from other people and my environment that my own signal gets buried", clair: "s" },
      { text: "I see or sense things but second-guess what they actually mean", clair: "p" },
      { text: "I hear guidance but dismiss it as my own imagination or wishful thinking", clair: "a" }
    ]
  },
  {
    q: "When you need to make an important decision, what is the most reliable way you receive inner guidance?",
    opts: [
      { text: "Something in my body gives me a clear yes or no — expansion vs. contraction, ease vs. heaviness", clair: "s" },
      { text: "I just know which direction to go — the certainty is there even when I can't explain it", clair: "k" },
      { text: "An image, symbol, or visual impression appears that points me in a direction", clair: "p" },
      { text: "Words arrive — sometimes a single phrase, sometimes a clear statement about what to do", clair: "a" }
    ]
  },
  {
    q: "As a child, before you had language for any of this, which of these was most true for you?",
    opts: [
      { text: "I felt things deeply and could sense the emotions and energy of people around me", clair: "s" },
      { text: "I often knew things I shouldn't have been able to know — adults found it unsettling", clair: "k" },
      { text: "I had a vivid inner visual world — imaginary friends, rich imagery, strong visual memory", clair: "p" },
      { text: "I heard things — voices, music, or sounds others couldn't — or had a very active inner narrator", clair: "a" }
    ]
  },
  {
    q: "When you receive genuine intuitive guidance, how would you describe its quality compared to ordinary thought?",
    opts: [
      { text: "It is quieter and more certain — there is no emotional charge attached to it, just knowing", clair: "k" },
      { text: "It comes with a physical sensation — a warmth, a weight, a shift in the body", clair: "s" },
      { text: "It feels visual — either a literal image or a sense of seeing something clearly", clair: "p" },
      { text: "It has a different tone or quality — like hearing something rather than thinking it", clair: "a" }
    ]
  },
  {
    q: "Which of these descriptions sounds most like your experience of your inner world?",
    opts: [
      { text: "My mind is active and analytical, but occasionally something arrives that is completely different — quieter, whole, and already true", clair: "k" },
      { text: "My body is always responding to my environment — I am highly attuned to energy, mood, and atmosphere", clair: "s" },
      { text: "I think in images — memories, imagined scenarios, and symbolic impressions are how I process experience", clair: "p" },
      { text: "I have a rich inner voice or soundtrack — I notice words, phrases, music, and sound as a way of knowing", clair: "a" }
    ]
  },
  {
    q: "After spending time in a crowded or emotionally charged environment, what is most typical for you?",
    opts: [
      { text: "I feel energetically heavy or drained — I have taken on something from the environment", clair: "s" },
      { text: "I have a lot of downloaded information I need to process — impressions and knowings that arrived without invitation", clair: "k" },
      { text: "I am full of visual impressions and images I picked up that I need to make sense of", clair: "p" },
      { text: "There is a lot of inner noise — sounds, words, and voices I absorbed that I need to quiet down", clair: "a" }
    ]
  },
  {
    q: "When you receive guidance through your channel at its clearest, which of these best captures what it feels like?",
    opts: [
      { text: "A deep physical settling — like my body is exhaling a yes", clair: "s" },
      { text: "A sudden landing of complete information — like a light turning on in a dark room", clair: "k" },
      { text: "A clear inner seeing — like watching something on a screen behind my eyes", clair: "p" },
      { text: "A voice or sound that feels like it comes from somewhere deeper than my usual thoughts", clair: "a" }
    ]
  }
];

function Fireworks({ onDone }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth || 800;
    canvas.height = canvas.offsetHeight || 600;
    const colors = ["#D4537E","#7F77DD","#e89ab5","#AFA9EC","#f7c6d8","#534AB7","#fff","#ED93B1","#CECBF6"];
    const particles = [];
    for (let b = 0; b < 10; b++) {
      const bx = 80 + Math.random() * (canvas.width - 160);
      const by = 40 + Math.random() * (canvas.height * 0.55);
      for (let i = 0; i < 30; i++) {
        const angle = (Math.PI * 2 / 30) * i;
        const speed = 2.5 + Math.random() * 4.5;
        particles.push({ x: bx, y: by, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 1.5, alpha: 1, color: colors[Math.floor(Math.random() * colors.length)], size: 2 + Math.random() * 3.5, decay: 0.014 + Math.random() * 0.012 });
      }
    }
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.09; p.vx *= 0.99; p.alpha -= p.decay;
        if (p.alpha > 0) { alive = true; ctx.save(); ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      });
      if (alive) raf = requestAnimationFrame(draw); else onDone && onDone();
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 9999 }} />;
}

function QuizPage({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const selectAnswer = (qIdx, clair) => {
    const next = { ...answers, [qIdx]: clair };
    setAnswers(next);
    if (qIdx < quizQuestions.length - 1) {
      setTimeout(() => setCurrentQ(qIdx + 1), 300);
    }
  };

  const calcResult = () => {
    const scores = { p: 0, k: 0, s: 0, a: 0 };
    Object.values(answers).forEach(c => { scores[c]++; });
    const sorted = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    return { primary: sorted[0], secondary: sorted[1], scores };
  };

  const submit = () => {
    const r = calcResult();
    setResult(r);
    setSubmitted(true);
  };

  const allAnswered = Object.keys(answers).length === quizQuestions.length;
  const progress = Math.round((Object.keys(answers).length / quizQuestions.length) * 100);

  const S = {
    wrap: { minHeight: "100vh", background: "#f7f4fb", fontFamily: "'Plus Jakarta Sans',sans-serif", padding: "0 0 80px" },
    header: { background: "linear-gradient(135deg,#1a1025,#2d1f4e)", padding: "0 32px", height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(212,83,126,0.15)", flexShrink: 0 },
    hLeft: { display: "flex", alignItems: "center", gap: 12 },
    gem: { width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#D4537E,#7F77DD)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 },
    hName: { fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 17, color: "#f7f4fb", letterSpacing: "0.02em" },
    inner: { maxWidth: 620, margin: "0 auto", padding: "40px 24px" },
    eyebrow: { fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: "2px", color: "#a89ec0", fontWeight: 700, marginBottom: 8 },
    heading: { fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: "clamp(26px,4vw,36px)", color: "#1a1525", lineHeight: 1.2, marginBottom: 12 },
    sub: { fontSize: 14, color: "#5a5070", lineHeight: 1.75, marginBottom: 28 },
    progWrap: { marginBottom: 32 },
    progRow: { display: "flex", justifyContent: "space-between", marginBottom: 8 },
    progLabel: { fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#a89ec0", fontWeight: 700 },
    progTrack: { height: 6, background: "#ede8f5", borderRadius: 3, overflow: "hidden", marginBottom: 10 },
    progFill: { height: "100%", background: "linear-gradient(90deg,#D4537E,#7F77DD)", borderRadius: 3, transition: "width .4s ease" },
    dots: { display: "flex", gap: 4 },
    qCard: { background: "#fff", border: "1px solid rgba(127,119,221,0.12)", borderRadius: 16, padding: "24px", marginBottom: 20 },
    qNum: { fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: "1.5px", color: "#7F77DD", fontWeight: 700, marginBottom: 10 },
    qText: { fontSize: 16, fontWeight: 500, color: "#1a1525", lineHeight: 1.55, marginBottom: 20 },
    optBtn: { display: "block", width: "100%", textAlign: "left", fontSize: 13, padding: "12px 16px", borderRadius: 10, border: "1px solid rgba(127,119,221,0.12)", background: "#fff", color: "#4a4062", cursor: "pointer", marginBottom: 8, lineHeight: 1.55, transition: "all .12s", fontFamily: "'Plus Jakarta Sans',sans-serif" },
    optSel: { background: "#FBEAF0", borderColor: "#D4537E", borderWidth: 2, color: "#72243E", fontWeight: 500 },
    navRow: { display: "flex", gap: 10, marginTop: 8 },
    navBtn: { flex: 1, padding: "11px", borderRadius: 10, border: "1px solid rgba(127,119,221,0.2)", background: "#fff", color: "#7F77DD", fontSize: 13, cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 500 },
    submitBtn: { width: "100%", padding: "14px 28px", borderRadius: 50, border: "none", background: "linear-gradient(135deg,#D4537E,#7F77DD)", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Plus Jakarta Sans',sans-serif", marginTop: 24 },
  };

  if (submitted && result) {
    const cd = clairData[result.primary];
    const sec = clairData[result.secondary];
    const total = quizQuestions.length;
    return (
      <div style={S.wrap}>
        <style>{FONTS}</style>
        <div style={S.header}>
          <div style={S.hLeft}><div style={S.gem}>✦</div><span style={S.hName}>Intuitive Alchemy <em style={{fontStyle:"italic",color:"#e89ab5"}}>Academy</em></span></div>
          <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"rgba(247,244,251,0.4)",letterSpacing:"1px"}}>CLAIR ASSESSMENT RESULTS</span>
        </div>
        <div style={S.inner}>
          <div style={S.eyebrow}>YOUR RESULTS</div>
          <div style={S.heading}>Your clair<br /><em style={{fontStyle:"italic",color:"#D4537E"}}>signature revealed.</em></div>
          <p style={S.sub}>Based on your answers across 12 questions, here is how your intuitive channel actually works.</p>

          <div style={{background:"linear-gradient(135deg,#2d1f4e,#1a1025)",borderRadius:16,padding:24,marginBottom:16}}>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,letterSpacing:"2px",color:"rgba(232,154,181,0.65)",marginBottom:8,fontWeight:700}}>PRIMARY CHANNEL — {Math.round((result.scores[result.primary]/total)*100)}% of responses</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:28,color:"#f7f4fb",marginBottom:6}}>{cd.name}</div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"rgba(232,154,181,0.6)",marginBottom:14}}>{cd.sense}</div>
            <p style={{fontSize:13,color:"rgba(247,244,251,0.65)",lineHeight:1.8,marginBottom:14}}>{cd.desc}</p>
            <div style={{borderTop:"1px solid rgba(247,244,251,0.08)",paddingTop:14,marginTop:4}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,letterSpacing:"1.5px",color:"rgba(232,154,181,0.5)",marginBottom:8,fontWeight:700}}>HOW IT SPEAKS</div>
              <p style={{fontSize:13,color:"rgba(247,244,251,0.55)",lineHeight:1.75}}>{cd.how}</p>
            </div>
            <div style={{borderTop:"1px solid rgba(247,244,251,0.08)",paddingTop:14,marginTop:14}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,letterSpacing:"1.5px",color:"rgba(232,154,181,0.5)",marginBottom:8,fontWeight:700}}>YOUR GROWTH EDGE</div>
              <p style={{fontSize:13,color:"rgba(247,244,251,0.55)",lineHeight:1.75}}>{cd.challenge}</p>
            </div>
          </div>

          {result.secondary && result.scores[result.secondary] > 0 && (
            <div style={{background:"#FBEAF0",borderRadius:14,padding:20,marginBottom:16,border:"1px solid #ED93B1"}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,letterSpacing:"2px",color:"#993556",marginBottom:6,fontWeight:700}}>SUPPORTING CHANNEL — {Math.round((result.scores[result.secondary]/total)*100)}% of responses</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:20,color:"#4B1528",marginBottom:6}}>{sec.name}</div>
              <p style={{fontSize:13,color:"#72243E",lineHeight:1.75}}>{sec.desc}</p>
            </div>
          )}

          <div style={{background:"#EEEDFE",borderRadius:14,padding:20,marginBottom:28,border:"1px solid #AFA9EC"}}>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,letterSpacing:"2px",color:"#534AB7",marginBottom:8,fontWeight:700}}>YOUR 7-DAY PRACTICE — STEP 3</div>
            <p style={{fontSize:13,color:"#3C3489",lineHeight:1.8}}>{cd.practice}</p>
          </div>

          <button style={S.submitBtn} onClick={() => onComplete(result.primary)}>
            Continue to your completion ✦
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={S.wrap}>
      <style>{FONTS}</style>
      <div style={S.header}>
        <div style={S.hLeft}><div style={S.gem}>✦</div><span style={S.hName}>Intuitive Alchemy <em style={{fontStyle:"italic",color:"#e89ab5"}}>Academy</em></span></div>
        <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"rgba(247,244,251,0.4)",letterSpacing:"1px"}}>CLAIR ASSESSMENT</span>
      </div>
      <div style={S.inner}>
        <div style={S.eyebrow}>CLAIR SIGNATURE ASSESSMENT</div>
        <div style={S.heading}>Find your<br /><em style={{fontStyle:"italic",color:"#D4537E"}}>dominant channel.</em></div>
        <p style={S.sub}>12 questions. Answer based on what is consistently true for you — not what sounds most appealing. There are no right or wrong answers, only honest ones.</p>

        <div style={S.progWrap}>
          <div style={S.progRow}>
            <span style={S.progLabel}>QUESTION {currentQ + 1} OF {quizQuestions.length}</span>
            <span style={S.progLabel}>{progress}% complete</span>
          </div>
          <div style={S.progTrack}><div style={{...S.progFill, width:`${progress}%`}} /></div>
          <div style={S.dots}>
            {quizQuestions.map((_, i) => (
              <div key={i} style={{flex:1,height:4,borderRadius:2,background:answers[i]?"#D4537E":i===currentQ?"#7F77DD":"#ede8f5",cursor:"pointer",transition:"background .2s"}} onClick={() => setCurrentQ(i)} />
            ))}
          </div>
        </div>

        {quizQuestions.map((q, qi) => qi !== currentQ ? null : (
          <div key={qi} style={S.qCard}>
            <div style={S.qNum}>QUESTION {qi + 1}</div>
            <div style={S.qText}>{q.q}</div>
            {q.opts.map((o, oi) => (
              <button key={oi} style={{...S.optBtn, ...(answers[qi]===o.clair?S.optSel:{})}} onClick={() => selectAnswer(qi, o.clair)}>{o.text}</button>
            ))}
          </div>
        ))}

        <div style={S.navRow}>
          {currentQ > 0 && <button style={S.navBtn} onClick={() => setCurrentQ(currentQ - 1)}>← Previous</button>}
          {currentQ < quizQuestions.length - 1 && answers[currentQ] && <button style={{...S.navBtn,marginLeft:"auto"}} onClick={() => setCurrentQ(currentQ + 1)}>Next →</button>}
        </div>

        {allAnswered && (
          <button style={S.submitBtn} onClick={submit}>See my clair signature →</button>
        )}

        {!allAnswered && (
          <p style={{textAlign:"center",fontSize:12,color:"#a89ec0",marginTop:20,fontFamily:"'Space Mono',monospace",letterSpacing:"0.5px"}}>
            {quizQuestions.length - Object.keys(answers).length} question{quizQuestions.length - Object.keys(answers).length !== 1 ? "s" : ""} remaining
          </p>
        )}
      </div>
    </div>
  );
}

function CompletionPage({ dominantClair }) {
  const cd = clairData[dominantClair] || clairData.k;
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(160deg,#1a1025 0%,#2d1f4e 55%,#1a1025 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
      <style>{FONTS}</style>
      <div style={{ maxWidth: 560, width: "100%", textAlign: "center" }}>
        <div style={{ width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg,#D4537E,#7F77DD)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, margin: "0 auto 24px" }}>✦</div>
        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: "2.5px", color: "rgba(232,154,181,0.65)", marginBottom: 14, fontWeight: 700 }}>BLUEPRINT COMPLETE</div>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: "clamp(34px,5vw,50px)", color: "#f7f4fb", lineHeight: 1.15, marginBottom: 18 }}>
          You have found<br /><em style={{ fontStyle: "italic", color: "#e89ab5" }}>your channel.</em>
        </h1>
        <p style={{ fontSize: 15, color: "rgba(247,244,251,0.55)", lineHeight: 1.85, marginBottom: 32 }}>
          You came here because you knew your intuition and psychic gifts were real — you just didn't have a clear way to work with them. Now you do. This is the beginning of developing those gifts with intention, on purpose, in your everyday life.
        </p>

        <div style={{ background: "rgba(247,244,251,0.05)", border: "1px solid rgba(212,83,126,0.2)", borderRadius: 16, padding: 24, marginBottom: 28, textAlign: "left" }}>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: "2px", color: "rgba(232,154,181,0.55)", marginBottom: 8, fontWeight: 700 }}>YOUR CONFIRMED DOMINANT CHANNEL</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 600, color: "#f7f4fb", marginBottom: 8 }}>{cd.name}</div>
          <p style={{ fontSize: 13, color: "rgba(247,244,251,0.5)", lineHeight: 1.8, marginBottom: 14 }}>{cd.desc}</p>
          <div style={{ borderTop: "1px solid rgba(247,244,251,0.08)", paddingTop: 14 }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: "1.5px", color: "rgba(232,154,181,0.4)", marginBottom: 6, fontWeight: 700 }}>YOUR DEVELOPMENT FOCUS</div>
            <p style={{ fontSize: 13, color: "rgba(247,244,251,0.45)", lineHeight: 1.75 }}>{cd.develop}</p>
          </div>
        </div>

        <div style={{ background: "rgba(127,119,221,0.08)", border: "1px solid rgba(127,119,221,0.22)", borderRadius: 18, padding: 28, marginBottom: 28 }}>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: "2px", color: "rgba(232,154,181,0.55)", marginBottom: 10, fontWeight: 700 }}>YOUR NEXT STEP</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, fontSize: 24, color: "#f7f4fb", marginBottom: 12, lineHeight: 1.25 }}>
            Welcome to the<br /><em style={{ fontStyle: "italic", color: "#e89ab5" }}>Academy.</em>
          </div>
          <p style={{ fontSize: 14, color: "rgba(247,244,251,0.55)", lineHeight: 1.85, marginBottom: 22 }}>
            Intuitive Alchemy Academy is a fully built world for people who want to develop their intuitive and psychic gifts — and actually know how to use them. Structured like Hogwarts — with Elemental Houses, departments of study, a full curriculum, and a community of people on exactly the same path. This is where the real development happens.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, marginBottom: 22 }}>
            {[
              "Elemental Houses — find your people",
              "Intuition Bootcamp Challenge",
              "Full structured curriculum",
              "Departments of spiritual study",
              "Active practitioner community",
              "Tools, resources and new teachings"
            ].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", background: "rgba(212,83,126,0.08)", borderRadius: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#D4537E", flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: "rgba(247,244,251,0.65)", lineHeight: 1.4 }}>{f}</span>
              </div>
            ))}
          </div>
          <a href="https://www.skool.com/intuitive-alchemy-academy" target="_blank" rel="noreferrer" style={{ display: "block", background: "linear-gradient(135deg,#D4537E,#7F77DD)", color: "#fff", padding: "15px 28px", borderRadius: 50, textDecoration: "none", fontWeight: 600, fontSize: 14, letterSpacing: "0.02em", fontFamily: "'Plus Jakarta Sans',sans-serif", textAlign: "center" }}>
            Enter Intuitive Alchemy Academy
          </a>
          <p style={{ fontSize: 11, color: "rgba(247,244,251,0.25)", marginTop: 12, fontFamily: "'Space Mono',monospace", letterSpacing: "0.5px", textAlign: "center" }}>Start with a 7-day free trial · Cancel any time</p>
        </div>
        <p style={{ fontSize: 9, color: "rgba(247,244,251,0.2)", fontFamily: "'Space Mono',monospace", letterSpacing: "1.5px" }}>INTUITIVE ALCHEMY ACADEMY · CLAIR ACTIVATION BLUEPRINT</p>
      </div>
    </div>
  );
}

export default function ClairBlueprint() {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState({});
  const [mobileNav, setMobileNav] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [screen, setScreen] = useState("course"); // course | quiz | completion
  const [dominantClair, setDominantClair] = useState(null);
  const [expandedClair, setExpandedClair] = useState(null);
  const [channelDetailClair, setChannelDetailClair] = useState(null);
  const [practiceDetailClair, setPracticeDetailClair] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [commitChecked, setCommitChecked] = useState({});

  const toggleDone = (i) => {
    setDone(prev => {
      const next = { ...prev, [i]: !prev[i] };
      if (!prev[i]) {
        setFireworks(true);
        const allDone = lessons.every((_, idx) => next[idx]);
        if (allDone) setTimeout(() => setScreen("quiz"), 2200);
      }
      return next;
    });
  };

  const doneCount = Object.values(done).filter(Boolean).length;
  const progress = Math.round((doneCount / lessons.length) * 100);
  const lesson = lessons[active];

  const discernmentItems = [
    { label: "Did it arrive without effort?", body: "Genuine guidance is not generated by thinking harder. It appears. If you had to construct it, it is more likely the mind building an answer than the channel delivering one." },
    { label: "Is the tone neutral rather than urgent or fearful?", body: "Fear creates urgency and catastrophising. Intuition tends to be quiet, steady, even matter-of-fact — even when delivering unwelcome information." },
    { label: "Has it repeated across different contexts?", body: "Real guidance is persistent. It returns across different days, situations, and contexts until you act on it. A thought that appeared once and disappeared is less reliable." },
    { label: "Is it actually yours?", body: "Check the origin — particularly important for clairsentients. Did this feeling, knowing, or impression arise from within your own field, or did you absorb it from someone or somewhere else?" }
  ];

  if (screen === "quiz") return <QuizPage onComplete={(clair) => { setDominantClair(clair); setScreen("completion"); }} />;
  if (screen === "completion") return <CompletionPage dominantClair={dominantClair || "k"} />;

  return (
    <div className="app">
      {fireworks && <Fireworks onDone={() => setFireworks(false)} />}
      <style>{`
        ${FONTS}
        *{margin:0;padding:0;box-sizing:border-box}
        .app{font-family:'Plus Jakarta Sans',sans-serif;height:100vh;display:flex;flex-direction:column;background:#f7f4fb;color:#1a1525;overflow:hidden}
        .topbar{background:linear-gradient(135deg,#1a1025,#2d1f4e);padding:0 24px;flex-shrink:0;border-bottom:1px solid rgba(212,83,126,0.15)}
        .tb-row{height:54px;display:flex;align-items:center;justify-content:space-between}
        .tb-left{display:flex;align-items:center;gap:12px}
        .tb-gem{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#D4537E,#7F77DD);display:flex;align-items:center;justify-content:center;font-size:14px}
        .tb-name{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:17px;color:#f7f4fb;letter-spacing:0.02em}
        .tb-name em{font-style:italic;color:#e89ab5}
        .tb-right{display:flex;align-items:center;gap:20px}
        .tb-prog-wrap{display:flex;align-items:center;gap:9px}
        .tb-prog-track{width:110px;height:4px;background:rgba(247,244,251,0.1);border-radius:2px;overflow:hidden}
        .tb-prog-fill{height:100%;background:linear-gradient(90deg,#D4537E,#7F77DD);border-radius:2px;transition:width .5s ease}
        .tb-prog-pct{font-family:'Space Mono',monospace;font-size:10px;font-weight:700;color:rgba(232,154,181,0.75);min-width:28px}
        .tb-nav{display:flex;gap:24px}
        .tb-link{font-size:12px;font-weight:500;color:rgba(247,244,251,0.4);padding:18px 0;border-bottom:2px solid transparent;cursor:default;letter-spacing:0.04em}
        .tb-link.active{color:#f7f4fb;border-bottom-color:#D4537E}
        .mob-tog{display:none;background:none;border:none;color:#f7f4fb;font-size:20px;cursor:pointer}
        .layout{flex:1;display:flex;overflow:hidden}
        .sidebar{width:290px;min-width:290px;background:#fff;border-right:1px solid rgba(127,119,221,0.1);display:flex;flex-direction:column;overflow:hidden}
        .side-hdr{padding:22px 22px 18px;border-bottom:1px solid rgba(127,119,221,0.08)}
        .side-course-name{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:17px;color:#1a1525;line-height:1.3;margin-bottom:14px}
        .side-prog-row{display:flex;align-items:center;gap:10px}
        .side-prog-bg{flex:1;height:6px;background:#f0ebf8;border-radius:3px;overflow:hidden}
        .side-prog-fill{height:100%;background:linear-gradient(90deg,#D4537E,#7F77DD);border-radius:3px;transition:width .5s ease}
        .side-prog-pct{font-family:'Space Mono',monospace;font-size:10px;font-weight:700;color:#7F77DD;min-width:30px;text-align:right}
        .side-list{flex:1;overflow-y:auto;padding:10px 12px 16px}
        .side-item{display:flex;align-items:center;gap:11px;padding:10px;border-radius:10px;cursor:pointer;transition:all .15s;margin-bottom:2px}
        .side-item:hover{background:#f7f4fb}
        .side-item.active-item{background:rgba(212,83,126,0.06)}
        .side-check{width:22px;height:22px;min-width:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .2s}
        .side-check.pend{border:1.5px solid #d0c8e0}
        .side-check.comp{background:linear-gradient(135deg,#D4537E,#7F77DD);border:none}
        .side-item-title{font-size:13px;color:#3d3550;font-weight:400;line-height:1.35}
        .side-item.active-item .side-item-title{color:#D4537E;font-weight:600}
        .side-dur{font-size:11px;color:#a89ec0;margin-top:1px;font-family:'Space Mono',monospace}
        .side-quiz-btn{margin:12px;padding:12px 16px;background:linear-gradient(135deg,#D4537E,#7F77DD);border:none;border-radius:12px;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;width:calc(100% - 24px);text-align:center}
        .side-quiz-btn:disabled{background:#ede8f5;color:#a89ec0;cursor:not-allowed}
        .main{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
        .main-inner{max-width:740px;padding:32px 40px 80px}
        .lesson-eyebrow{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:1.5px;color:#a89ec0;font-weight:700;margin-bottom:8px}
        .lesson-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:24px}
        .lesson-title{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:clamp(24px,3vw,30px);color:#1a1525;line-height:1.2}
        .mark-btn{display:inline-flex;align-items:center;gap:6px;font-family:'Space Mono',monospace;font-size:10px;letter-spacing:1px;font-weight:700;padding:8px 16px;border-radius:50px;border:none;cursor:pointer;transition:all .2s;flex-shrink:0;margin-top:4px}
        .mark-btn.pend{background:rgba(212,83,126,0.1);color:#D4537E}
        .mark-btn.pend:hover{background:rgba(212,83,126,0.18)}
        .mark-btn.comp{background:linear-gradient(135deg,#D4537E,#7F77DD);color:#fff}
        .video-frame{background:linear-gradient(135deg,#1a1025,#2d1f4e);border-radius:16px;overflow:hidden;margin-bottom:28px;cursor:pointer}
        .video-inner{padding:0 0 52% 0;position:relative}
        .video-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
        .video-play{width:60px;height:60px;border-radius:50%;background:rgba(212,83,126,0.2);border:2px solid rgba(212,83,126,0.4);display:flex;align-items:center;justify-content:center;transition:all .2s}
        .video-frame:hover .video-play{background:rgba(212,83,126,0.35);transform:scale(1.06)}
        .video-tri{width:0;height:0;border-top:11px solid transparent;border-bottom:11px solid transparent;border-left:18px solid #f7f4fb;margin-left:3px}
        .video-meta{margin-top:12px;display:flex;align-items:center;gap:10px}
        .video-dur-label{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:1px;color:rgba(247,244,251,0.35)}
        .video-cta{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:15px;color:rgba(247,244,251,0.55)}
        .lesson-desc{font-size:15px;line-height:1.8;color:#5a5070;margin-bottom:28px;padding-bottom:28px;border-bottom:1px solid rgba(127,119,221,0.1)}
        .sec-hdr{display:flex;align-items:center;gap:10px;margin-bottom:16px}
        .sec-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
        .sec-lbl{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;font-weight:700}
        .sec-lbl.tk{color:#D4537E} .sec-dot.tk{background:#D4537E}
        .sec-lbl.act{color:#1D9E75} .sec-dot.act{background:#1D9E75}
        .sec-lbl.int{color:#7F77DD} .sec-dot.int{background:#7F77DD}
        .tk-item{display:flex;gap:12px;margin-bottom:13px;font-size:14px;line-height:1.75;color:#4a4062}
        .tk-dash{color:#D4537E;font-weight:700;min-width:14px;margin-top:3px;font-size:12px}
        .act-wrap{margin-top:28px;padding-top:28px;border-top:1px solid rgba(127,119,221,0.1)}
        .act-item{display:flex;gap:14px;padding:14px 16px;background:#fff;border-radius:12px;border:1px solid rgba(127,119,221,0.1);margin-bottom:10px;align-items:flex-start}
        .act-num{width:26px;height:26px;min-width:26px;border-radius:50%;background:rgba(29,158,117,0.1);display:flex;align-items:center;justify-content:center;font-family:'Space Mono',monospace;font-size:10px;font-weight:700;color:#1D9E75;margin-top:1px}
        .act-text{font-size:14px;line-height:1.65;color:#2d2a33}
        .interactive-wrap{margin-top:28px;padding-top:28px;border-top:1px solid rgba(127,119,221,0.1)}
        .clair-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
        .clair-card{background:#fff;border:1px solid rgba(127,119,221,0.12);border-radius:12px;padding:14px;cursor:pointer;transition:all .15s}
        .clair-card:hover{background:#f7f4fb;border-color:rgba(212,83,126,0.2)}
        .clair-card.sel{border:2px solid #D4537E;background:#FBEAF0}
        .cc-name{font-size:13px;font-weight:600;color:#1a1525;margin-bottom:2px}
        .cc-sub{font-size:12px;color:#a89ec0}
        .clair-detail{background:#f7f4fb;border-radius:12px;padding:14px 16px;margin-bottom:14px;min-height:56px}
        .clair-detail p{font-size:13px;color:#5a5070;line-height:1.75}
        .clair-detail strong{font-weight:600;color:#1a1525}
        .check-list{margin-bottom:14px}
        .check-item{display:flex;align-items:flex-start;gap:11px;padding:11px 0;border-bottom:1px solid rgba(127,119,221,0.08);cursor:pointer}
        .check-item:last-child{border-bottom:none}
        .chk{width:18px;height:18px;border-radius:5px;border:1.5px solid #d0c8e0;flex-shrink:0;margin-top:2px;display:flex;align-items:center;justify-content:center;transition:all .15s}
        .check-item.chkd .chk{background:linear-gradient(135deg,#D4537E,#7F77DD);border:none}
        .chk-tick{display:none;width:9px;height:6px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translateY(-1px)}
        .check-item.chkd .chk-tick{display:block}
        .chk-label{font-size:13px;font-weight:600;color:#1a1525;margin-bottom:3px}
        .chk-body{font-size:12px;color:#7a7090;line-height:1.6}
        .check-item.chkd .chk-label,.check-item.chkd .chk-body{color:#b0a8c8}
        .commit-item{display:flex;align-items:center;gap:11px;padding:10px 0;border-bottom:1px solid rgba(127,119,221,0.08);cursor:pointer}
        .commit-item:last-child{border-bottom:none}
        .commit-item .chk-label{font-size:13px;font-weight:400;color:#4a4062;margin-bottom:0}
        .commit-item.chkd .chk-label{color:#b0a8c8}
        .highlight-box{background:#EEEDFE;border-radius:12px;padding:14px 16px;margin-bottom:14px}
        .highlight-box p{font-size:13px;color:#3C3489;line-height:1.75}
        .highlight-box strong{font-weight:600;color:#26215C}
        .pink-box{background:#FBEAF0;border-radius:12px;padding:14px 16px;margin-bottom:14px}
        .pink-box p{font-size:13px;color:#72243E;line-height:1.75}
        .pink-box strong{font-weight:600;color:#4B1528}
        .q-label{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:1.5px;color:#7F77DD;font-weight:700;margin-bottom:8px}
        .q-body{font-size:14px;color:#3d3550;line-height:1.65;margin-bottom:12px;font-weight:500}
        .lesson-bottom{margin-top:32px;padding-top:24px;border-top:1px solid rgba(127,119,221,0.1);display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
        .done-btn{display:inline-flex;align-items:center;gap:8px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:600;font-size:13px;padding:12px 24px;border-radius:50px;border:none;cursor:pointer;transition:all .2s}
        .done-btn.pend{background:linear-gradient(135deg,#D4537E,#7F77DD);color:#fff}
        .done-btn.pend:hover{opacity:0.9;transform:translateY(-1px)}
        .done-btn.comp{background:#E1F5EE;color:#085041}
        .next-btn{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#a89ec0;cursor:pointer;transition:color .15s;background:none;border:none;font-family:'Plus Jakarta Sans',sans-serif}
        .next-btn:hover{color:#D4537E}
        .footer{margin-top:48px;padding-top:24px;border-top:1px solid rgba(127,119,221,0.08);text-align:center}
        .f-brand{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:15px;color:#1a1525;margin-bottom:4px}
        .f-sub{font-size:11px;color:#a89ec0;margin-bottom:6px}
        .f-credit{font-family:'Space Mono',monospace;font-size:8px;letter-spacing:2px;color:#d0c8e0;margin-top:8px}
        @media(max-width:768px){
          .tb-nav,.tb-prog-wrap{display:none}
          .mob-tog{display:block}
          .layout{position:relative}
          .sidebar{position:absolute;left:0;top:0;bottom:0;z-index:100;transform:translateX(-100%);transition:transform .25s ease}
          .sidebar.open{transform:translateX(0)}
          .mob-overlay{display:none;position:absolute;inset:0;background:rgba(0,0,0,0.3);z-index:99}
          .mob-overlay.show{display:block}
          .main-inner{padding:24px 20px 80px}
          .lesson-top{flex-direction:column;gap:8px}
          .lesson-bottom{flex-direction:column;gap:12px;align-items:stretch}
          .done-btn,.next-btn{justify-content:center}
          .clair-grid{grid-template-columns:1fr}
        }
      `}</style>

      <div className="topbar">
        <div className="tb-row">
          <div className="tb-left">
            <button className="mob-tog" onClick={() => setMobileNav(!mobileNav)}>☰</button>
            <div className="tb-gem">✦</div>
            <div className="tb-name">Intuitive Alchemy <em>Academy</em></div>
          </div>
          <div className="tb-right">
            <div className="tb-prog-wrap">
              <div className="tb-prog-track"><div className="tb-prog-fill" style={{ width: `${progress}%` }} /></div>
              <div className="tb-prog-pct">{progress}%</div>
            </div>
            <div className="tb-nav">
              <span className="tb-link active">Blueprint</span>
              <span className="tb-link">Community</span>
            </div>
          </div>
        </div>
      </div>

      <div className="layout">
        <div className={`mob-overlay ${mobileNav ? "show" : ""}`} onClick={() => setMobileNav(false)} />
        <div className={`sidebar ${mobileNav ? "open" : ""}`}>
          <div className="side-hdr">
            <div className="side-course-name">Clair Activation Blueprint</div>
            <div className="side-prog-row">
              <div className="side-prog-bg"><div className="side-prog-fill" style={{ width: `${progress}%` }} /></div>
              <div className="side-prog-pct">{progress}%</div>
            </div>
          </div>
          <div className="side-list">
            {lessons.map((l, i) => (
              <div key={i} className={`side-item ${active === i ? "active-item" : ""}`} onClick={() => { setActive(i); setMobileNav(false); }}>
                <div className={`side-check ${done[i] ? "comp" : "pend"}`}>
                  {done[i] && <svg width="11" height="11" viewBox="0 0 14 14" fill="none"><path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                <div>
                  <div className="side-item-title">{l.title}</div>
                  <div className="side-dur">{l.dur}</div>
                </div>
              </div>
            ))}
          </div>
          <button className="side-quiz-btn" disabled={doneCount < lessons.length} onClick={() => setScreen("quiz")}>
            {doneCount < lessons.length ? `Complete all lessons to unlock assessment` : `Take your clair assessment →`}
          </button>
        </div>

        <div className="main">
          <div className="main-inner" key={active}>

            <div style={{marginBottom:28}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"1.5px",fontWeight:700,color:"#a89ec0"}}>COURSE PROGRESS</span>
                <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,fontWeight:700,color:"#7F77DD"}}>{doneCount} of {lessons.length} complete</span>
              </div>
              <div style={{height:8,background:"#ede8f5",borderRadius:4,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${progress}%`,background:"linear-gradient(90deg,#D4537E,#7F77DD)",borderRadius:4,transition:"width .5s ease"}} />
              </div>
              <div style={{display:"flex",gap:6,marginTop:10}}>
                {lessons.map((l,i)=>(
                  <div key={i} onClick={()=>setActive(i)} style={{flex:1,height:4,borderRadius:2,background:done[i]?"#D4537E":active===i?"#7F77DD":"#ede8f5",cursor:"pointer",transition:"background .2s"}} title={l.title} />
                ))}
              </div>
            </div>

            <div className="lesson-eyebrow">LESSON {lesson.id + 1} OF {lessons.length} · {lesson.dur}</div>
            <div className="lesson-top">
              <div className="lesson-title">{lesson.title}</div>
              <button className={`mark-btn ${done[active] ? "comp" : "pend"}`} onClick={() => toggleDone(active)}>
                {done[active] ? "✓ Complete" : "○ Mark Complete"}
              </button>
            </div>

            {lesson.videoUrl ? (
              <div style={{position:"relative",paddingBottom:"56.25%",height:0,overflow:"hidden",borderRadius:16,marginBottom:28,background:"#1a1025"}}>
                <iframe
                  src={lesson.videoUrl.replace("loom.com/share/","loom.com/embed/")}
                  frameBorder="0"
                  allowFullScreen
                  style={{position:"absolute",top:0,left:0,width:"100%",height:"100%",borderRadius:16}}
                />
              </div>
            ) : (
              <div className="video-frame">
                <div className="video-inner">
                  <div className="video-overlay">
                    <div className="video-play"><div className="video-tri" /></div>
                    <div className="video-meta">
                      <span className="video-dur-label">⏱ {lesson.dur}</span>
                      <span className="video-cta">Video coming soon</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="lesson-desc">{lesson.desc}</div>
            <div className="sec-hdr"><div className="sec-dot tk" /><div className="sec-lbl tk">KEY TEACHINGS</div></div>
            {lesson.takeaways.map((t, i) => (
              <div className="tk-item" key={i}><span className="tk-dash">—</span><span>{t}</span></div>
            ))}

            {active === 1 && (
              <div className="interactive-wrap">
                <div className="sec-hdr"><div className="sec-dot int" /><div className="sec-lbl int">EXPLORE THE FOUR CLAIRS</div></div>
                <div className="pink-box" style={{marginBottom:14}}><p><strong>Note from the video:</strong> In the recording I refer to this explorer as being "below" — it is actually here, above the action steps. Select any clair card to read its full description.</p></div>
                <div className="clair-grid">
                  {Object.entries(clairData).map(([key, c]) => (
                    <div key={key} className={`clair-card ${expandedClair === key ? "sel" : ""}`} onClick={() => setExpandedClair(expandedClair === key ? null : key)}>
                      <div className="cc-name">{c.name}</div><div className="cc-sub">{c.sense}</div>
                    </div>
                  ))}
                </div>
                {expandedClair && <div className="clair-detail"><p><strong>{clairData[expandedClair].name} — {clairData[expandedClair].sense}.</strong> {clairData[expandedClair].desc}</p></div>}
                <div className="pink-box"><p><strong>Remember:</strong> Claircognizance and Clairsentience are far more common as dominant channels than most people realise. If you have always known things without knowing how, or felt your environment in your body before your mind registered it — those are channels, not quirks.</p></div>
              </div>
            )}

            {active === 2 && (
              <div className="interactive-wrap">
                <div className="sec-hdr"><div className="sec-dot int" /><div className="sec-lbl int">HOW EACH CHANNEL COMMUNICATES</div></div>
                <div className="pink-box" style={{marginBottom:14}}><p><strong>Note from the video:</strong> In the recording I refer to this section as being "below" — it is here, above the action steps. Select your clair to explore its communication style and growth edge.</p></div>
                <div className="q-body" style={{marginBottom:12}}>Select any clair to explore its specific communication style and growth edge.</div>
                <div className="clair-grid">
                  {Object.entries(clairData).map(([key, c]) => (
                    <div key={key} className={`clair-card ${channelDetailClair === key ? "sel" : ""}`} onClick={() => setChannelDetailClair(channelDetailClair === key ? null : key)}>
                      <div className="cc-name">{c.name}</div><div className="cc-sub">{c.sense}</div>
                    </div>
                  ))}
                </div>
                {channelDetailClair && <div className="clair-detail"><p><strong>When active:</strong> {clairData[channelDetailClair].how}</p><p style={{marginTop:10}}><strong>Growth edge:</strong> {clairData[channelDetailClair].challenge}</p></div>}
                <div className="highlight-box"><p><strong>The most important distinction:</strong> Fear creates urgency and noise. Intuition creates clarity and quiet. If the message is demanding an immediate reaction or catastrophising — that is almost always the nervous system, not the channel. Real guidance is patient and will return.</p></div>
              </div>
            )}

            {active === 3 && (
              <div className="interactive-wrap">
                <div className="sec-hdr"><div className="sec-dot int" /><div className="sec-lbl int">THE DISCERNMENT FRAMEWORK</div></div>
                <div className="pink-box" style={{marginBottom:14}}><p><strong>Note from the video:</strong> In the recording I refer to this checklist as being "below" — it is here, above the action steps. Work through each question and check it off as you consider it.</p></div>
                <div className="q-body" style={{marginBottom:12}}>Apply these four questions to a recent piece of guidance you received but were unsure whether to trust.</div>
                <div className="check-list">
                  {discernmentItems.map((item, i) => (
                    <div key={i} className={`check-item ${checkedItems[i] ? "chkd" : ""}`} onClick={() => setCheckedItems(p => ({ ...p, [i]: !p[i] }))}>
                      <div className="chk"><div className="chk-tick" /></div>
                      <div><div className="chk-label">{item.label}</div><div className="chk-body">{item.body}</div></div>
                    </div>
                  ))}
                </div>
                <div className="pink-box"><p><strong>This is not a pass/fail test.</strong> You are building a discernment practice. Not every piece of guidance will check all four boxes — and that is fine.</p></div>
              </div>
            )}

            {active === 4 && (
              <div className="interactive-wrap">
                <div className="sec-hdr"><div className="sec-dot int" /><div className="sec-lbl int">DEVELOPMENT FOCUS BY CHANNEL</div></div>
                <div className="pink-box" style={{marginBottom:14}}><p><strong>Note from the video:</strong> In the recording I refer to this section as being "below" — it is here, above the action steps. Select your dominant clair to see your specific development focus.</p></div>
                <div className="q-body" style={{marginBottom:12}}>Select your channel to see your specific development focus and the most effective practice for strengthening it.</div>
                <div className="clair-grid">
                  {Object.entries(clairData).map(([key, c]) => (
                    <div key={key} className={`clair-card ${practiceDetailClair === key ? "sel" : ""}`} onClick={() => setPracticeDetailClair(practiceDetailClair === key ? null : key)}>
                      <div className="cc-name">{c.name}</div><div className="cc-sub">{c.sense}</div>
                    </div>
                  ))}
                </div>
                {practiceDetailClair && <div className="clair-detail"><p>{clairData[practiceDetailClair].develop}</p></div>}
              </div>
            )}

            {active === 5 && (
              <div className="interactive-wrap">
                <div className="sec-hdr"><div className="sec-dot int" /><div className="sec-lbl int">YOUR 7-DAY COMMITMENT</div></div>
                <div className="q-body" style={{marginBottom:12}}>Check each item as your commitment to beginning the practice after completing the assessment.</div>
                <div className="check-list">
                  {["I will complete the full clair assessment after this lesson.", "I have a journal or notes app ready to record what I receive each day.", "I will practice for 5–10 minutes daily for the next 7 days — same time each day.", "I will review all 7 days of notes at the end of the week and look for patterns.", "I will post in the community when I begin and share my dominant clair."].map((item, i) => (
                    <div key={i} className={`commit-item check-item ${commitChecked[i] ? "chkd" : ""}`} onClick={() => setCommitChecked(p => ({ ...p, [i]: !p[i] }))}>
                      <div className="chk"><div className="chk-tick" /></div>
                      <div className="chk-label">{item}</div>
                    </div>
                  ))}
                </div>
                <div className="highlight-box"><p><strong>Next step:</strong> Once you mark this lesson complete, the full clair assessment unlocks. It takes about 5 minutes and will confirm your dominant channel with a personalised result.</p></div>
              </div>
            )}

            <div className="act-wrap">
              <div className="sec-hdr"><div className="sec-dot act" /><div className="sec-lbl act">ACTION STEPS</div></div>
              {lesson.actions.map((a, i) => (
                <div className="act-item" key={i}><div className="act-num">{i + 1}</div><div className="act-text">{a}</div></div>
              ))}
            </div>

            <div className="lesson-bottom">
              <button className={`done-btn ${done[active] ? "comp" : "pend"}`} onClick={() => toggleDone(active)}>
                {done[active] ? "✓ Lesson Complete" : "Mark Lesson Complete"}
              </button>
              <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
                {active < lessons.length - 1 && (
                  <button className="next-btn" onClick={() => setActive(active + 1)}>
                    Next: {lessons[active + 1].title} →
                  </button>
                )}
                {doneCount === lessons.length && (
                  <button className="done-btn pend" onClick={() => setScreen("quiz")}>
                    Take your clair assessment ✦
                  </button>
                )}
              </div>
            </div>

            <div className="footer">
              <div className="f-brand">Intuitive Alchemy Academy</div>
              <div className="f-sub">Clair Activation Blueprint</div>
              <div className="f-credit">INTUITIVE ALCHEMY ACADEMY · ALL RIGHTS RESERVED</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
