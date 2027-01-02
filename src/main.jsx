import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const posts = [
  {
    href: 'turtle-journey-canvas2d.html',
    title: "Building Turtle's Journey with Canvas 2D, Web Audio and Emoji",
    subtitle: 'A five-stage browser game drawn with shapes and brought to life with native sound',
    date: 'January 1, 2027',
  },
  {
    href: 'ui-design-and-data-structure.html',
    title: 'UI design and the role of data structure',
    subtitle: 'A brief overview on how we can visualise the UI in terms of data',
    date: 'September 21, 2022',
  },
  {
    href: 'host-webapp-on-firebase.html',
    title: 'Build a webapp using react and host it over Firebase',
    subtitle: 'Development and deployment',
    date: 'September 19, 2022',
  },
];

function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a className="brand" href="/index.html">Code Aajkal</a>
      <a className="home-link" href="/index.html">Home</a>
    </nav>
  );
}

function HomePage() {
  return (
    <>
      <header className="home-hero">
        <div className="hero-content">
          <p className="eyebrow">Development · Data structures · Algorithms</p>
          <h1>Code Aajkal</h1>
          <p className="hero-subtitle">
            Subscribe on{' '}
            <a href="https://www.youtube.com/channel/UCOWyoTBpVj3a-IZMB17HFJQ" target="_blank" rel="noreferrer">
              YouTube
            </a>
          </p>
        </div>
      </header>
      <main className="home-content">
        <div className="post-list">
          {posts.map((post) => (
            <article className="post-preview" key={post.href}>
              <a href={`/${post.href}`}>
                <h2>{post.title}</h2>
                <p>{post.subtitle}</p>
              </a>
              <time>Posted on {post.date}</time>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

function ArticleLayout({ title, pageTitle, description, subtitle, date, children }) {
  React.useEffect(() => {
    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [description, pageTitle]);

  return (
    <>
      <SiteNav />
      <header className="article-hero">
        <div className="article-hero-content">
          <h1>{title}</h1>
          <p className="article-subtitle">{subtitle}</p>
          <time>Posted on {date}</time>
        </div>
      </header>
      <article className="article-content">{children}</article>
    </>
  );
}

function UiDataArticle() {
  return (
    <ArticleLayout
      title="UI design and the role of data structure"
      pageTitle="Code Aajkal - UI Design and DS"
      description="Blog explaining how data structure plays an important part in UI development"
      subtitle="A brief overview on how we can visualise the UI in terms of data."
      date="September 21, 2022"
    >
      <p>
        This will be a short post but we will try to understand the advantages we can get by
        visualing the UI as a data structure.
      </p>
      <p>
        I will start with an example (as shown below) and as we go through developing the screen
        we will notice that how visualising the UI in form of the data can greatly reduce the
        code size and improve the maintenance burden
      </p>
      <img
        className="article-image"
        src="/assets/img/sample-webpage-design.png"
        alt="A page layout with a header, table of contents, photo and article text"
      />
      <p>
        The design represent a pretty ordinary page with a <strong>header section</strong>{' '}
        followed by a <strong>left panel</strong> to show table of contents and a{' '}
        <strong>main area</strong> where there is a photo with lot of text with the main content
        of the page.
      </p>
      <p>
        If I consider{' '}
        <a href="https://getbootstrap.com/docs/5.1/layout/css-grid/" target="_blank" rel="noreferrer">
          bootstrap
        </a>{' '}
        as my CSS framework then using the grid layout I can write the HTML for this type of
        design as below
      </p>
      <pre><code>{`<div class="container">
  <div class="row">
    <div class="col-12 headline">HEADLINE</div>
  </div>
  <div class="row">
    <div class="col-3">Table of contents</div>
    <div class="col-9">
      <div class="row">
        <div class="col-4">Photo</div>
        <div class="col-8">
          <div class="row">
            <div class="col-12">Paragraph 1</div>
          </div>\`
          <div class="row">
            <div class="col-12">Paragraph 2</div>
          </div>
          <div class="row">
            <div class="col-12">Paragraph 3</div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12">Multiple lines of articles</div>
      </div>
    </div>
  </div>
</div>`}</code></pre>
      <p>You will start to notice that there is a pattern here and the structure can be stored in an array. An example is shown below</p>
      <pre><code>{`const screen = [{
  className: 'container',
  children: [{
    className: 'row',
    children: [{ className: 'col-12', content: 'HEADLINE' }],
  }, {
    className: 'row',
    children: [{
      className: 'col-3',
      content: 'Table of content'
    }, {
      className: 'col-9',
      children: [{
        className: 'row',
        children: [{
          className: 'col-4',
          content: 'PHOTO'
        }, {
          className: 'col-8',
          children: [{
            className: 'row',
            children: [{ className: 'col-12', content: 'Paragraph 1' }]
          }, {
            className: 'row',
            children: [{ className: 'col-12', content: 'Paragraph 1' }]
          }, {
            className: 'row',
            children: [{ className: 'col-12', content: 'Paragraph 1' }]
          }]
        }]
      }, {
        className: 'row',
        children: [{ className: 'col-12', content: 'Multiple lines of articles' }],
      }]
    }],
  }]
}];`}</code></pre>
      <p>
        Using the above array we can easily generate the required HTML with the help of any of
        the UI libraries (react, angular, vue etc.) or just the plain javascript (example
        implementation) as shown below
      </p>
      <pre><code>{`function generateHTML(elements) {
  return elements.map((element) =>
    \`<div class="\${element.className}">
      \${element.content != null
        ? element.content
        : generateHTML(element.children)}
    </div>\`);
}

document.body.innerHTML = generateHTML(screen);`}</code></pre>
      <p>As you can see we went from multiple lines of HTML to just a few lines of javascript code to achieve the same UI.</p>
      <p>Now we can argue that the HTML code here is replaced with the giant array but this does provide us additional benefits such as</p>
      <ul>
        <li>Now we can get this array from an API (or import it from a separate file) and generate a new HTML altogether without ever touching our UI code.</li>
        <li>The code can be easily tested using lighter unit tests without relying a lot on screenshot comparisons.</li>
        <li>A lot of repetition (e.g. starting or closing HTML tags and setting attributes) as seen in the HTML is no longer needed etc.</li>
      </ul>
      <p>In the end I would like to mention that there will be scenarios where it is easier to just write the HTML but if there is a possibility to optimise the HTML and represent it in terms of data we should strive for that.</p>
    </ArticleLayout>
  );
}

function TurtleJourneyArticleLegacy() {
  return (
    <ArticleLayout
      title="Building Turtle's Journey with Canvas 2D, Web Audio and Emoji"
      pageTitle="Code Aajkal - Building Turtle's Journey with Canvas 2D"
      description="A behind-the-scenes look at Turtle's Journey, a five-stage Canvas 2D game using vector drawing, Web Audio and emoji instead of sprite sheets or a third-party game engine."
      subtitle="A tiny ocean, a growing turtle, and a complete game loop built from browser-native tools."
      date="January 1, 2027"
    >
      <section className="article-intro article-intro-with-heading">
        <div className="article-intro-copy">
          <p>
            <a href="https://spiel-hub.web.app/games/turtle-journey" target="_blank" rel="noreferrer">
              Play Turtle's Journey
            </a>
            {' '}before reading the implementation. This article builds a complete, smaller version
            of the same idea: one canvas, plain JavaScript state, keyboard and pointer input,
            Canvas 2D drawing, and browser-generated sound.
          </p>
          <h2>1. Create the page and the game state</h2>
          <p>
            Every game object starts as data. The player has a position and radius; collectibles and
            hazards have positions; the stage has a goal. A value such as <code>invincible</code>
            {' '}expresses a timer in seconds rather than a frame count, so the same rules work on fast
            and slow devices.
          </p>
        </div>
        <figure className="article-figure article-intro-image">
          <img
            className="article-image"
            src="/assets/img/turtle-journey-hatch.png"
            alt="A hatchling turtle and a swooping bird during Turtle's Journey stage one"
          />
          <figcaption>
            The opening beach run draws its hatchling, hazards and scrolling shoreline in real time.
          </figcaption>
        </figure>
        <p>
          <a href="https://spiel-hub.web.app/games/turtle-journey" target="_blank" rel="noreferrer">
            Play Turtle's Journey
          </a>
          {' '}in your browser. This post looks at how the game turns Canvas 2D, the Web Audio API
          and a few well-chosen emoji into a five-stage adventure, without sprite sheets or a
          third-party game engine.
        </p>
        <p>
          The code is split into a few focused pieces: the game engine owns state and rules,
          the renderer paints each frame, and the view wires controls, the HUD and sound
          together. That separation makes each animation easier to reason about: the simulation
          decides what happened, and the renderer decides how it looks.
        </p>
        <p>
          Start with one HTML canvas and keep the game state in a plain JavaScript object.
          The browser can then update that state, draw it, and repeat every frame.
        </p>
        <pre><code>{`<canvas id="game" width="390" height="680"></canvas>

<script>
  const canvas = document.querySelector('#game');
  const ctx = canvas.getContext('2d');

  const state = {
    stage: 1,
    player: { x: 195, y: 540, radius: 18, lives: 3, invincible: 0 },
    collectibles: [],
    particles: [],
  };`}</code></pre>
        <p>
          Keeping mutable values in <code>state</code> makes the rules easier to follow.
          <code>drawTurtle()</code> should never change game outcomes; it should only turn
          the current state into pixels.
        </p>
        <h2>One animation loop, no fixed frame-rate promise</h2>
        <p>
          The view asks the browser for the next animation frame, advances the simulation
          using elapsed time, then draws the latest state. Movement and effects are scaled
          by <code>dt</code>, rather than assuming every screen refresh takes the same
          amount of time.
        </p>
        <pre><code>{`function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
  lastFrameTime = now;

  stepGame(state, dt, input);
  renderGame(ctx, state);
  requestAnimationFrame(frame);
}`}</code></pre>
        <p>
          <code>requestAnimationFrame</code> normally follows the display's refresh rate,
          often around 60 frames per second on a 60 Hz screen. The game does not lock itself
          to 60 FPS: actual frame rate depends on the device and browser. Capping a long
          frame delta at 50 milliseconds keeps a stalled tab from making one update leap
          too far ahead.
        </p>
        <p>
          The game defines 390-by-680 as its base dimensions, then measures the actual game
          frame on mount and resize. Its backing resolution accounts for device pixel ratio,
          capped at 2.5, so the shapes stay crisp on high-density screens without endlessly
          multiplying the number of pixels drawn.
        </p>
        <p>
          Build a small input object from keyboard and pointer events, then pass it to the
          engine. This gives mouse, touch and keyboard controls the same movement interface.
        </p>
        <pre><code>{`const input = { left: false, right: false, up: false, down: false };

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') input.left = true;
  if (event.key === 'ArrowRight') input.right = true;
  if (event.key === 'ArrowUp') input.up = true;
  if (event.key === 'ArrowDown') input.down = true;
});

window.addEventListener('keyup', (event) => {
  if (event.key === 'ArrowLeft') input.left = false;
  if (event.key === 'ArrowRight') input.right = false;
  if (event.key === 'ArrowUp') input.up = false;
  if (event.key === 'ArrowDown') input.down = false;
});

function stepGame(state, dt, input) {
  const horizontal = Number(input.right) - Number(input.left);
  const vertical = Number(input.down) - Number(input.up);
  state.player.x += horizontal * 180 * dt;
  state.player.y += vertical * 180 * dt;
  state.player.x = Math.max(24, Math.min(366, state.player.x));
  state.player.y = Math.max(24, Math.min(656, state.player.y));
}`}</code></pre>
      </section>

      <h2>Drawing a turtle from paths and curves</h2>
      <p>
        The player, birds, fish, sharks, whales, eggs and collectibles are drawn with Canvas 2D
        paths, ellipses, gradients and strokes. For example, the turtle's shell starts as a
        simple ellipse:
      </p>
      <pre><code>{`function drawTurtle(ctx, player, time) {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(Math.sin(time * 3) * 0.08);

  ctx.fillStyle = '#55b894';
  ctx.beginPath();
  ctx.ellipse(0, 0, player.radius, player.radius * 1.12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#2f7d69';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-player.radius * 0.7, -5);
  ctx.quadraticCurveTo(0, 6, player.radius * 0.7, -5);
  ctx.moveTo(0, -player.radius);
  ctx.quadraticCurveTo(-4, 0, 0, player.radius);
  ctx.stroke();

  ctx.fillStyle = '#9bd9a4';
  ctx.beginPath();
  ctx.ellipse(player.radius * 0.9, 0, 9, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}`}</code></pre>
      <p>
        The renderer layers the shell, scute lines, head, eyes and flippers to make the complete
        character. A sine wave moves the flippers and gently tilts the turtle as it swims. The
        backgrounds are drawn the same way: scrolling sand ripples on the beach, then deepening
        ocean gradients, moving light rays, current lines, bubbles and a coral-reef glow.
        Because these are vector shapes rather than imported sprite sheets, their motion and
        colors can respond directly to the game state.
      </p>

      <h2>Egg hatching: a short animation with clear beats</h2>
      <p>
        Hatching lasts 2.2 seconds. The egg first wobbles; a zigzag crack appears after 20% of
        the timer, then at 52% the shell bursts into 18 flying fragments and the hatch sound
        plays. The baby turtle emerges at 65% of its normal size and scales smoothly to full
        size while its flippers paddle.
      </p>
      <pre><code>{`const wobbleIntensity = cracked ? 0.24 : 0.12;
const wobble = Math.sin(progress * Math.PI * 14) * wobbleIntensity;`}</code></pre>
      <p>
        A timer drives the entire sequence, so the crack, shell burst, sound and emergence stay
        in step with the animation loop. No sprite frames need to be downloaded or synchronized.
      </p>
      <pre><code>{`function updateHatching(hatching, dt) {
  hatching.elapsed += dt;
  const progress = Math.min(1, hatching.elapsed / hatching.duration);
  const cracked = progress >= 0.20;
  const releasedFragments = progress >= 0.52;
  const visibleScale = progress >= 0.65
    ? 0.65 + 0.35 * Math.min(1, (progress - 0.65) / 0.35)
    : 0;

  if (cracked) drawCracks(ctx);
  if (releasedFragments && !hatching.burstMade) {
    spawnShellFragments(state.particles);
    playTone(audioContext, 660, 0.12);
    hatching.burstMade = true;
  }

  drawBabyTurtle(ctx, visibleScale);
  return progress === 1;
}`}</code></pre>

      <h2>Hits: blinking and bubbles, not a hit-triggered blur</h2>
      <p>
        Birds and later sea predators are hazards. The engine checks approximate circle-to-circle
        collisions; when one lands, it removes a life, grants 1.6 seconds of invulnerability,
        and creates a burst of pink bubbles.
      </p>
      <pre><code>{`state.player.lives = Math.max(0, state.player.lives - 1);
state.player.invincibilityTimer = INVINCIBILITY_DURATION;
state.player.blinkVisible = false;
spawnPinkImpactBubbles(state, hitX, hitY, rng);`}</code></pre>
      <p>
        During that brief invulnerability window, the turtle alternates between full opacity and
        a lower alpha, making the hit easy to read without stopping play. One clarification:
        the current game does not blur the canvas when a hazard hits. Its CSS does use a subtle
        backdrop blur behind menu overlays; the collision feedback itself is the blink, bubbles
        and sound.
      </p>
      <pre><code>{`function overlapsCircle(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const distance = Math.hypot(dx, dy);
  return distance < a.radius + b.radius;
}

function updateCollisions(state) {
  if (state.player.invincible > 0) return;

  for (const hazard of state.hazards) {
    if (overlapsCircle(state.player, hazard)) {
      state.player.lives -= 1;
      state.player.invincible = 1.6;
      state.player.blinkVisible = false;
      spawnPinkImpactBubbles(state.particles, hazard.x, hazard.y);
      playTone(audioContext, 120, 0.18);
      break;
    }
  }
}`}</code></pre>

      <h2>Growth that the player can feel</h2>
      <p>
        In stage two, the turtle eats 50 pieces of plankton and small fish. Every five bites,
        its radius increases by 0.8 logical pixels, starting at 18 and stopping at the adult
        radius of 26. Each size increase gets its own sparkle burst and ascending growth sound.
      </p>
      <pre><code>{`const growthSteps = Math.floor(Math.max(0, bites) / 5);
const radius = Math.min(26, 18 + growthSteps * 0.8);`}</code></pre>
      <p>
        Later stages change the goal and the collectible: glowing pearls, pulsing heart rings,
        then coral shells. The turtle's size, the particles and the audio all reinforce progress
        without adding a new animation framework.
      </p>
      <p>
        Model each stage as a goal instead of writing a separate game. The engine only needs
        the target, the collector and a transition flag; the renderer can draw each stage's
        chosen collectible and background.
      </p>
      <pre><code>{`const stages = [
  { name: 'Hatch', goal: 'survive', target: 25 },
  { name: 'Grow', goal: 'bites', target: 50 },
  { name: 'Pearls', goal: 'pearls', target: 12 },
  { name: 'Heart current', goal: 'rings', target: 10 },
  { name: 'Soulmate', goal: 'shells', target: 8 },
];

function updateProgress(state) {
  const stage = stages[state.stage - 1];
  if (stage.goal === 'bites' && state.bites >= stage.target) {
    beginStageTransition(state);
  } else if (stage.goal !== 'survive' && state.collected >= stage.target) {
    beginStageTransition(state);
  }
}

function beginStageTransition(state) {
  state.transition = { elapsed: 0, duration: 2.2 };
  state.hazards = [];
  state.collectibles = [];
}`}</code></pre>

      <h2>Stage transitions tell the story</h2>
      <p>
        The five stages form a small arc: hatch and dodge birds on the beach, grow in the open
        ocean, gather pearls, follow the heart-current rings, and collect coral shells to find
        the soulmate. The first stage is time-based; the remaining stages use collection goals.
      </p>
      <p>
        When a goal is reached, the game clears the active hazards and collectibles, awards a
        stage bonus and enters a 2.2-second transition. The player drifts toward the center while
        the background scrolls faster. The beach-to-ocean transition sweeps a turquoise wave
        across the screen; later transitions use stage-colored glows and a banner that fades and
        scales into view. In the finale, the soulmate sways inside a pulsing halo, and the
        reunion releases rising hearts.
      </p>
      <pre><code>{`function updateTransition(state, dt) {
  if (!state.transition) return;

  state.transition.elapsed += dt;
  const progress = Math.min(1, state.transition.elapsed / state.transition.duration);
  state.player.x += (195 - state.player.x) * 3 * dt;
  state.scrollSpeed = 120 + progress * 180;

  if (progress === 1) {
    state.stage = Math.min(5, state.stage + 1);
    state.transition = null;
    resetStage(state, stages[state.stage - 1]);
  }
}`}</code></pre>
      <p>
        The transition uses normal state fields rather than a separate animation library:
        elapsed time controls the banner, wave and player movement. Once the timer reaches
        one, reset the hazards and collectibles and advance the stage.
      </p>
      <pre><code>{`function drawBanner(ctx, title, progress) {
  ctx.save();
  ctx.globalAlpha = Math.sin(progress * Math.PI);
  ctx.translate(195, 330);
  ctx.scale(0.8 + progress * 0.2, 0.8 + progress * 0.2);
  ctx.fillStyle = '#fff';
  ctx.font = '700 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 0, 0);
  ctx.restore();
}`}</code></pre>

      <h2>Sound and emoji are browser features, too</h2>
      <p>
        There are no audio files. The audio module builds notes with the browser's Web Audio API:
        oscillators generate the tones and gain envelopes shape their volume. Each stage has a
        short melody, while hatching, collecting,
        collisions and growth have distinct sound effects. Audio is unlocked after a click or
        key press because browsers generally require a user gesture before playing sound; music
        and effects can also be muted independently.
      </p>
      <pre><code>{`let audioContext;

function unlockAudio() {
  audioContext ??= new AudioContext();
  if (audioContext.state === 'suspended') audioContext.resume();
}

function playTone(frequency, duration = 0.12) {
  unlockAudio();

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const now = audioContext.currentTime;

  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

window.addEventListener('pointerdown', unlockAudio, { once: true });
window.addEventListener('keydown', unlockAudio, { once: true });`}</code></pre>
      <p>
        Call <code>playTone()</code> for a collectible, collision or stage event. A short
        gain envelope prevents clicks, while changing the frequency gives each action a
        distinct sound. Browsers require the unlock on a real user gesture, so the first
        pointer or key event both creates and resumes the audio context.
      </p>
      <p>
        Emoji are used where text-based UI is a good fit: the turtle on the title card, stage
        icons, hearts for lives and the settings button. They render as ordinary text in the
        browser, while the moving turtle and sea life remain Canvas drawings. This keeps the
        interface light, though emoji artwork can vary slightly between operating systems.
      </p>

      <h2>Try the game</h2>
      <p>
        Turtle's Journey is a good example of how much atmosphere can come from a small set of
        browser APIs. Keep state separate from drawing, make motion depend on elapsed time, and
        use a few well-timed particles and sounds to give important moments weight.
      </p>
      <pre><code>{`let previousTime = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - previousTime) / 1000);
  previousTime = now;

  updateHatching(state.hatching, dt);
  stepGame(state, dt, input);
  updateCollisions(state);
  updateProgress(state);
  updateTransition(state, dt);
  updateParticles(state.particles, dt);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBackground(ctx, state);
  drawCollectibles(ctx, state.collectibles);
  drawHazards(ctx, state.hazards);
  drawTurtle(ctx, state.player, now / 1000);
  drawParticles(ctx, state.particles);
  drawHud(ctx, state);

  requestAnimationFrame(frame);
}

unlockCanvasResolution(canvas);
requestAnimationFrame(frame);`}</code></pre>
      <p>
        From this point, one small improvement can make the prototype feel complete: spawn
        hazards and collectibles from an array of rules, increment <code>state.collected</code>
        on overlap, and replace the demo positions with random or timed spawn rates. The
        remaining stages can share the same loop, collision code and particle system; only
        the goal and the drawn objects need to change.
      </p>
      <p>
        <a href="https://spiel-hub.web.app/games/turtle-journey" target="_blank" rel="noreferrer">
          Play Turtle's Journey on Spiel Hub →
        </a>
      </p>
    </ArticleLayout>
  );
}

function TurtleJourneyArticle() {
  return (
    <ArticleLayout
      title="Building Turtle's Journey with Canvas 2D, Web Audio and Emoji"
      pageTitle="Code Aajkal - Building Turtle's Journey with Canvas 2D"
      description="Build a browser game with Canvas 2D, Web Audio and emoji using a state-update-render loop."
      subtitle="A practical, self-contained example of Turtle's Journey architecture."
      date="January 1, 2027"
    >
      <section className="article-intro article-intro-with-heading">
        <div className="article-intro-copy">
          <p>
            <a href="https://spiel-hub.web.app/games/turtle-journey" target="_blank" rel="noreferrer">
              Play Turtle's Journey
            </a>
            {' '}before reading the implementation. This article builds a complete, smaller version
            of the same idea: one canvas, plain JavaScript state, keyboard and pointer input,
            Canvas 2D drawing, and browser-generated sound.
          </p>
          <h2>1. Create the page and the game state</h2>
          <p>
            Every game object starts as data. The player has a position and radius; collectibles and
            hazards have positions. The stage is also data, with a goal and a target. A value such
            as <code>invincible</code> is a timer in seconds rather than a frame count.
          </p>
          <p>
            Plain data keeps each rule easy to inspect. The update loop changes positions and timers,
            while the renderer reads that state and draws shapes. This separation makes movement,
            collisions, sound, and stage changes separate and predictable.
          </p>
        </div>
        <figure className="article-figure article-intro-image">
          <img
            className="article-image"
            src="/assets/img/turtle-journey-hatch.png"
            alt="A hatchling turtle and a swooping bird during Turtle's Journey stage one"
          />
          <figcaption>
            The complete effect comes from many small systems: state, drawing, timing and feedback.
          </figcaption>
        </figure>
      </section>
      <pre><code>{`<!doctype html>
<canvas id="game" width="390" height="680"></canvas>

<script>
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');

const state = {
  stage: 0,
  score: 0,
  elapsed: 0,
  player: { x: 195, y: 540, radius: 18, lives: 3, invincible: 0 },
  hazards: [],
  collectibles: [],
};

const stages = [
  { name: 'Hatch', goal: 'survive', target: 25 },
  { name: 'Grow', goal: 'bites', target: 12 },
  { name: 'Pearls', goal: 'pearls', target: 8 },
  { name: 'Heart current', goal: 'rings', target: 6 },
  { name: 'Soulmate', goal: 'shells', target: 5 },
];
</script>`}</code></pre>
      <p>
        The HTML and state are intentionally small. Later functions update objects in <code>state</code>
        {' '}and drawing functions read it. The data never appears inside the canvas; the canvas is
        only an output surface.
      </p>

      <h2>2. Read keyboard and pointer input</h2>
      <p>
        One input object keeps the update loop independent of the browser event source. Keyboard
        movement fills it with booleans, while pointer movement stores a target position.
      </p>
      <pre><code>{`const input = { x: 0, y: 0, pointerX: null, pointerY: null };

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'a') input.x = -1;
  if (event.key === 'ArrowRight' || event.key === 'd') input.x = 1;
  if (event.key === 'ArrowUp' || event.key === 'w') input.y = -1;
  if (event.key === 'ArrowDown' || event.key === 's') input.y = 1;
});

window.addEventListener('keyup', (event) => {
  if (['ArrowLeft', 'ArrowRight', 'a', 'd'].includes(event.key)) input.x = 0;
  if (['ArrowUp', 'ArrowDown', 'w', 's'].includes(event.key)) input.y = 0;
});

canvas.addEventListener('pointermove', (event) => {
  const rect = canvas.getBoundingClientRect();
  input.pointerX = (event.clientX - rect.left) * 390 / rect.width;
  input.pointerY = (event.clientY - rect.top) * 680 / rect.height;
});

canvas.addEventListener('pointerleave', () => {
  input.pointerX = null;
  input.pointerY = null;
});`}</code></pre>

      <h2>3. Update movement with elapsed time</h2>
      <p>
        An animation frame supplies a timestamp. Subtract the previous timestamp and convert it
        to seconds. Multiplying movement and timers by <code>dt</code> prevents the player from
        traveling farther on a 120 Hz display than on a 60 Hz display.
      </p>
      <pre><code>{`function updatePlayer(dt) {
  const player = state.player;

  if (input.pointerX !== null) {
    player.x += (input.pointerX - player.x) * 8 * dt;
    player.y += (input.pointerY - player.y) * 8 * dt;
  } else {
    player.x += input.x * 180 * dt;
    player.y += input.y * 180 * dt;
  }

  player.x = Math.max(player.radius, Math.min(390 - player.radius, player.x));
  player.y = Math.max(player.radius, Math.min(680 - player.radius, player.y));
  player.invincible = Math.max(0, player.invincible - dt);
}`}</code></pre>
      <p>
        The pointer branch wins while a pointer position exists. Clearing <code>pointerX</code>
        and <code>pointerY</code> on pointer leave restores keyboard control.
      </p>

      <h2>4. Draw the turtle as shapes</h2>
      <p>
        A renderer starts with <code>save</code>, translates to the object's position, draws
        its shapes, and restores the previous canvas state. Ellipses, curves and strokes make
        the shell, head and flippers. They require no image files.
      </p>
      <pre><code>{`function drawTurtle(time) {
  const player = state.player;
  if (player.invincible > 0 && Math.floor(player.invincible * 10) % 2 === 0) return;

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(Math.sin(time * 3) * 0.08);

  ctx.fillStyle = '#55b894';
  ctx.beginPath();
  ctx.ellipse(0, 0, player.radius, player.radius * 1.12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#2f7d69';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, -4);
  ctx.quadraticCurveTo(0, 7, 12, -4);
  ctx.moveTo(0, -18);
  ctx.quadraticCurveTo(-3, 0, 0, 18);
  ctx.stroke();

  ctx.fillStyle = '#9bd9a4';
  ctx.beginPath();
  ctx.ellipse(17, 0, 9, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}`}</code></pre>

      <h2>5. Add spawning and collision detection</h2>
      <p>
        Hazards and collectibles can be represented by the same two properties: <code>x</code>,
        <code>y</code> and <code>radius</code>. A circle test is cheap and readable. On a collision,
        hazard contact costs one life and starts an invulnerability timer; collectible contact
        increments the stage goal.
      </p>
      <pre><code>{`function circleHit(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y) < a.radius + b.radius;
}

function spawn(array, radius, y = -30) {
  array.push({
    x: 30 + Math.random() * 330,
    y,
    radius,
  });
}

function updateObjects(dt) {
  for (const hazard of state.hazards) hazard.y += 150 * dt;
  for (const item of state.collectibles) item.y += 90 * dt;

  for (const hazard of state.hazards) {
    if (circleHit(state.player, hazard) && state.player.invincible === 0) {
      state.player.lives--;
      state.player.invincible = 1.6;
      hazard.y = 700;
    }
  }

  for (const item of state.collectibles) {
    if (circleHit(state.player, item)) {
      state.score++;
      item.y = 700;
    }
  }

  state.hazards = state.hazards.filter((item) => item.y < 710);
  state.collectibles = state.collectibles.filter((item) => item.y < 710);
}`}</code></pre>
      <p>
        Production code should also add edge conditions for an exhausted life and remove objects
        from arrays immediately after use. This example keeps the core collision rule visible.
      </p>

      <h2>6. Move through the five stage goals</h2>
      <p>
        The stage data makes progression declarative. Stage one is time-based. The other stages
        use <code>score</code> as their collection count. A stage transition pauses for 2.2 seconds,
        clears objects and advances to the next stage.
      </p>
      <pre><code>{`let transition = null;

function updateProgress(dt) {
  const stage = stages[state.stage];

  if (stage.goal === 'survive') {
    state.elapsed += dt;
    if (state.elapsed >= stage.target) transition = 2.2;
  } else if (state.score >= stage.target) {
    transition = 2.2;
  }

  if (transition !== null) {
    transition -= dt;
    if (transition <= 0) {
      state.stage = Math.min(stages.length - 1, state.stage + 1);
      state.score = 0;
      state.elapsed = 0;
      state.hazards = [];
      state.collectibles = [];
      transition = null;
    }
  }
}`}</code></pre>
      <p>
        This is a deliberately compact example. A larger version can change each stage's
        collectible, hazard, background and goal while preserving the same update and render loop.
      </p>

      <h2>7. Generate sound after a user gesture</h2>
      <p>
        <code>AudioContext</code> is created once, then short oscillators generate tones. Browsers
        normally require a click or key press before sound can play, so unlock the context in the
        first input event.
      </p>
      <pre><code>{`let audio;

function unlockAudio() {
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
}

function playTone(frequency, duration = 0.12) {
  unlockAudio();

  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;

  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

canvas.addEventListener('pointerdown', unlockAudio);
window.addEventListener('keydown', unlockAudio);`}</code></pre>

      <h2>8. Assemble the frame loop</h2>
      <p>
        The final loop has one ordering rule: update state, then clear and draw. The same order
        makes hatching, movement, collision, transition and particle effects appear in sync.
      </p>
      <pre><code>{`let previousTime = performance.now();
let hazardTimer = 0;
let collectibleTimer = 0;

function frame(now) {
  const dt = Math.min(0.05, (now - previousTime) / 1000);
  previousTime = now;

  updatePlayer(dt);
  updateObjects(dt);
  updateProgress(dt);

  hazardTimer += dt;
  collectibleTimer += dt;
  if (hazardTimer > 0.9) {
    spawn(state.hazards, 16);
    hazardTimer = 0;
  }
  if (collectibleTimer > 1.2) {
    spawn(state.collectibles, 10);
    collectibleTimer = 0;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const gradient = ctx.createLinearGradient(0, 0, 0, 680);
  gradient.addColorStop(0, '#72d8c5');
  gradient.addColorStop(1, '#087e98');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 390, 680);

  for (const item of state.hazards) {
    ctx.fillStyle = '#6b5846';
    ctx.beginPath();
    ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const item of state.collectibles) {
    ctx.fillStyle = '#ffe27a';
    ctx.beginPath();
    ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  drawTurtle(now / 1000);

  ctx.fillStyle = '#fff';
  ctx.font = '600 16px sans-serif';
  ctx.fillText(stages[state.stage].name, 16, 30);
  ctx.fillText('Lives: ' + state.player.lives, 16, 54);
  ctx.fillText('Score: ' + state.score, 16, 78);

  if (state.player.lives <= 0) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 0, 390, 680);
    ctx.fillStyle = '#fff';
    ctx.font = '700 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Try again', 195, 340);
  } else {
    requestAnimationFrame(frame);
  }
}

requestAnimationFrame(frame);`}</code></pre>
      <p>
        This is enough for a working first implementation. Extend it by assigning each stage
        a distinct spawn shape and speed, drawing separate particles for collection and impact,
        and replacing the repeated circles with the egg, shell, bird and ocean shapes described
        earlier. The architecture stays the same: update state, resolve interactions, then render
        from that state.
      </p>
      <p>
        <a href="https://spiel-hub.web.app/games/turtle-journey" target="_blank" rel="noreferrer">
          Play Turtle's Journey on Spiel Hub →
        </a>
      </p>
    </ArticleLayout>
  );
}

function FirebaseArticle() {
  return (
    <ArticleLayout
      title="Firebase is an app development platform that helps you build and grow apps"
      pageTitle="Code Aajkal - Deploy on Firebase"
      description="Blog explaining an approach to build a webapp and deploy it over firebase"
      subtitle="Backed by Google and trusted by millions of businesses around the world."
      date="September 19, 2022"
    >
      <p>
        The post assumes that the reader already has a basic understanding of HTML and CSS,
        Javascript is optional but it would be good if you are already aware of the concept. In
        this post we will learn how we can build a simple web application and deploy it over the
        internet using the free service provided by the{' '}
        <a href="https://firebase.google.com/" target="_blank" rel="noreferrer">firebase</a>. The
        only pre-requisite will be a{' '}
        <a href="https://accounts.google.com/" target="_blank" rel="noreferrer">google account</a>{' '}
        which will be used to login to the firebase and create/manage our application over there.
      </p>
      <p>
        Before we start with the HTML we will first create a new application in the{' '}
        <a href="https://console.firebase.com" target="_blank" rel="noreferrer">firebase console</a>.
        You will notice a button with text "Add project", click on it and provide a unique name
        for your project.
      </p>
      <img className="article-image" src="/assets/img/firebase-new-project.png" alt="Firebase console Add project screen" />
      <p>
        You will notice that a new id below the project name is generated for you. This will act
        as the subdomain name for your website. E.g. in this case you can access the website
        using the url <span className="inline-url">https://my-new-project-29a30.web.app</span>.
        You can choose to edit this to a new unique identifier or leave it as it is.
      </p>
      <p>
        In the next step you will be asked to enable google analytics which you can choose to
        configure or skip it. For the purpose of this exercise we will skip google analytics
        integration.
      </p>
      <p>Continue and finish the setup.</p>
      <h2>The Web Application</h2>
      <p>
        To build our web application we will be using{' '}
        <a href="https://reactjs.org/" target="_blank" rel="noreferrer">react</a>. The library
        provides a CLI{' '}
        <a href="https://reactjs.org/docs/create-a-new-react-app.html" target="_blank" rel="noreferrer">
          create-react-app
        </a>{' '}
        which will help us bootstrap our application. If you don't have{' '}
        <a href="https://nodejs.org/en/download/" target="_blank" rel="noreferrer">Node JS</a>{' '}
        please download and install the same.
      </p>
      <p>To start with the development we would first need to install the CLI using the node package manager (npm) globally so we can use it anywhere.</p>
      <pre><code>$ npm install -g create-react-app</code></pre>
      <p>Once install move to the desired location in the directory (e.g. Documents folder) and run the below commands</p>
      <pre><code>{`$ create-react-app firebase-react-app
$ cd firebase-react-app`}</code></pre>
      <p>At end of this step you will notice that there are new files generated by react as shown below</p>
      <img className="article-image" src="/assets/img/firebase-sample-folder-structure.png" alt="Example React application folder structure" />
      <p>
        In order to run the webapp we you can run the below command in the terminal and access
        the page at URL <a href="http://localhost:3000">http://localhost:3000</a>
      </p>
      <pre><code>$ npm start</code></pre>
      <p>To get our files for deployment we will execute</p>
      <pre><code>$ npm run build</code></pre>
      <p>This will generate a build folder which we will use in the next step.</p>
      <h2>Deployment</h2>
      <p>
        Before we start with deployment we need to install the{' '}
        <a href="https://firebase.google.com/docs/cli#install_the_firebase_cli" target="_blank" rel="noreferrer">
          firebase-cli
        </a>. The CLI provides multiple commands to help us deploy or application smoothly.
      </p>
      <p>
        To start with deployment first create a new folder with your project name and move all
        the files from the build folder inside a new public folder. Once done, login to the
        firebase account from terminal using
      </p>
      <pre><code>$ firebase login</code></pre>
      <p>To connect your local project files to your Firebase project, run</p>
      <pre><code>$ firebase init hosting</code></pre>
      <p>
        from the root of your local project directory. This will ask few questions such as
        selecting your project from the firebase account. Please select accordingly and finish
        the setup.
      </p>
      <p>
        The CLI will create a <code>firebase.json</code> file with default content the public
        folder as created earlier will be used to serve the HTML content. You can always change
        this by editing the <strong>public</strong> key in the <code>firebase.json</code> file.
      </p>
      <p>To finish the deployment we will have to run the below command from the root of our local project directory</p>
      <pre><code>$ firebase deploy --only hosting</code></pre>
      <p>
        You can now access your website over the internet using the URL{' '}
        <span className="inline-url">https://my-new-project-29a30.web.app</span>.
      </p>
    </ArticleLayout>
  );
}

function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="not-found">
        <h1>Page not found</h1>
        <p>This page isn't part of the available articles.</p>
        <a href="/index.html">Back to Code Aajkal</a>
      </main>
    </>
  );
}

function App() {
  const path = window.location.pathname;

  if (path === '/' || path === '/index.html') return <HomePage />;
  if (path === '/ui-design-and-data-structure.html') return <UiDataArticle />;
  if (path === '/host-webapp-on-firebase.html') return <FirebaseArticle />;
  if (path === '/turtle-journey-canvas2d.html') return <TurtleJourneyArticle />;
  return <NotFound />;
}

createRoot(document.getElementById('root')).render(<App />);
