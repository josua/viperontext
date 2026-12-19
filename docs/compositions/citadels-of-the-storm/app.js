/* Atlas standalone reader. No framework, network service or desktop state. */
(() => {
  'use strict';
  const select = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const mediaFiles = new Map();
  const mediaURLs = new Map();
  const notice = select('#media-notice');
  const missions = new Set((document.body.dataset.missions || '').split(',').filter(id => ['explore', 'build', 'siege'].includes(id)));
  const seen = new Set((document.body.dataset.observed || '').split(',').filter(id => ['gate', 'wall', 'tower'].includes(id)));
  const updateMissions = () => {
    document.body.dataset.missions = [...missions].join(',');
    select('#mission-count').textContent = `${missions.size} / 3 missions`;
    all('[data-mission]').forEach(item => {
      const complete = missions.has(item.dataset.mission);
      item.classList.toggle('complete', complete);
      select('b', item).textContent = complete ? '✓' : '◇';
      item.setAttribute('aria-label', `${item.textContent.trim()} : ${complete ? "complete" : "to discover"}`);
    });
  };
  const completeMission = id => { missions.add(id); updateMissions(); };
  updateMissions();
  const observations = {
    gate: ["The threshold", "To enter is to follow a route.", "Find the gate, then the path leading to it. Is access direct? Where do you cross the water? The image raises these questions; it cannot date the building."],
    wall: ["The boundary", "The curtain wall defines an inside.", "Follow the wall line. What seems protected? Where do the walls meet the terrain? A visible enclosure invites you to investigate its function through sources: defense, organization or display."],
    tower: ["The outlook", "Towers shape the silhouette.", "Observe their positions relative to walls and access routes. Compare shapes and heights. Understanding their uses and dates requires plans, remains or documentary sources for the monument."],
  };
  all('[data-observation]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.observation;
    const content = observations[key];
    all('[data-observation]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.observation === key)));
    const target = select('#observation');
    select('.eyebrow', target).textContent = content[0];
    select('h3', target).textContent = content[1];
    select('p', target).textContent = content[2];
    seen.add(key);
    document.body.dataset.observed = [...seen].join(',');
    if (seen.size === 3) completeMission('explore');
  }));
  const stages = [
    ["Choose a site.", "Before drawing the walls, examine the terrain: relief, soil and access. Here, the grid helps separate the building's form from the landscape."],
    ['Tailler, transporter, assembler.', "Walls combine materials and craft. See how the towers meet the enclosure. The diagram simplifies forms to make their assembly easier to understand."],
    ["Cover the spaces.", "The frame supports the roof covering. Connect each roof to the space beneath it. Woodworkers and stonemasons contribute to the same construction."],
    ["Connect the places.", "The building becomes a route: from outside to the gate, then to the courtyard and buildings. Imagine movement without confusing this diagram with a historical plan."],
  ];
  all('[data-build-stage]').forEach(button => button.addEventListener('click', () => {
    const stage = Number(button.dataset.buildStage);
    all('.diagram-layer').forEach(layer => { layer.toggleAttribute('hidden', Number(layer.dataset.stage) > stage); });
    all('[data-build-stage]').forEach(item => item.setAttribute('aria-pressed', String(Number(item.dataset.buildStage) === stage)));
    select('#stage-counter').textContent = `Stage ${stage + 1} / 4`;
    select('#stage-title').textContent = stages[stage][0];
    select('#stage-description').textContent = stages[stage][1];
    if (stage === 3) completeMission('build');
  }));
  const quizzes = {
    observation: { answer: 'no', correct: "Yes. Observation describes a form; dating requires other evidence. Pierrefonds reminds us that a silhouette can also result from restoration.", other: "A shape alone does not give an exact date. Compare sources, plans and documented features to date a building." },
    continuity: { answer: 'identity', correct: "Yes. Architecture, terrain, materials and light can connect views even when the camera moves.", other: "Framing can change. Consistent landmarks let us recognize the same world." },
  };
  all('[data-quiz]').forEach(quiz => all('[data-answer]', quiz).forEach(button => button.addEventListener('click', () => {
    const definition = quizzes[quiz.dataset.quiz];
    const correct = button.dataset.answer === definition.answer;
    all('[data-answer]', quiz).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const feedback = select('.quiz-feedback', quiz);
    feedback.textContent = correct ? definition.correct : definition.other;
    feedback.classList.toggle('correct', correct);
  })));
  const updateContinuity = () => {
    const count = all('[data-continuity]:checked').length;
    select('#continuity-feedback').textContent = ["Choose the anchors that will guide your creation.", "A first connection is established. Describe precisely what you want to retain.", "Two shared anchors: compare them in both views.", "Your common thread: the same materials, terrain and light. Move the camera and vary the action."][count];
  };
  all('[data-continuity]').forEach(input => input.addEventListener('change', updateContinuity));
  const themeButton = select('#theme');
  const updateThemeLabel = () => {
    const dark = document.body.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', dark ? "Switch to light theme" : "Switch to dark theme");
    select('span', themeButton).textContent = dark ? "Light" : "Dark";
  };
  themeButton.addEventListener('click', () => {
    document.body.dataset.theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    updateThemeLabel();
  });
  updateThemeLabel();
  window.addEventListener('grid-theme-change', event => {
    const theme = event.detail?.theme;
    if (theme !== 'light' && theme !== 'dark') return;
    document.body.dataset.theme = theme;
    updateThemeLabel();
  });
  const dialog = select('#image-dialog');
  const captureZoom = select('#capture-zoom');
  let previousFocus = null;
  all('[data-enlarge]').forEach(button => button.addEventListener('click', () => {
    previousFocus = button;
    const imageFilename = button.dataset.readableImage;
    const readableImage = button.hasAttribute('data-workflow-capture') || Boolean(imageFilename);
    dialog.classList.toggle('dragon-portrait-view', button.id === 'dragon-portrait' && select('#awaken-dragon').getAttribute('aria-pressed') === 'false');
    dialog.classList.toggle('workflow-capture-view', readableImage);
    dialog.classList.remove('capture-at-native-size');
    select('.workflow-dialog-tools', dialog).hidden = !readableImage;
    captureZoom.setAttribute('aria-pressed', 'false');
    captureZoom.textContent = 'Read at 100%';
    select('#dialog-capture-download').href = button.dataset.enlarge;
    select('#dialog-capture-download').download = imageFilename || 'comfyui-workflow.png';
    select('#dialog-capture-download').textContent = imageFilename ? 'Download full-size WebP' : 'Download full-size PNG';
    select('.dialog-image-frame', dialog).scrollTo(0, 0);
    select('img', dialog).src = button.dataset.enlarge;
    select('img', dialog).alt = button.dataset.caption;
    select('#dialog-caption').textContent = button.dataset.caption;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }));
  captureZoom.addEventListener('click', () => {
    const nativeSize = dialog.classList.toggle('capture-at-native-size');
    captureZoom.setAttribute('aria-pressed', String(nativeSize));
    captureZoom.textContent = nativeSize ? 'Fit capture' : 'Read at 100%';
    select('.dialog-image-frame', dialog).scrollTo(0, 0);
  });
  const closeDialog = () => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    previousFocus?.focus();
  };
  select('#close-image').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
  dialog.addEventListener('close', () => previousFocus?.focus());
  select('#print-page').addEventListener('click', () => window.print());

  all('[data-asset]').forEach(button => button.addEventListener('click', () => {
    const source = button.dataset.asset;
    const title = button.dataset.assetTitle;
    select('#asset-preview').src = source;
    select('#asset-preview').alt = title;
    select('#asset-title').textContent = title;
    select('#asset-enlarge').dataset.enlarge = source;
    select('#asset-enlarge').dataset.caption = title;
    all('[data-asset]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  select('#pin-reference').addEventListener('click', () => {
    select('#asset-reference').src = select('#asset-preview').getAttribute('src');
    select('#asset-reference').alt = select('#asset-preview').alt;
    select('#reference-title').textContent = select('#asset-title').textContent;
  });
  select('#awaken-dragon').addEventListener('click', event => {
    const button = event.currentTarget;
    const awakened = button.getAttribute('aria-pressed') !== 'true';
    const src = awakened ? button.dataset.awakened : button.dataset.normal;
    const caption = awakened ? "Dragon knight — ember awakening, two blades" : "Dragon knight — guardian of the citadel";
    select('#dragon-art').src = src;
    select('#dragon-art').alt = caption;
    select('#dragon-portrait').dataset.enlarge = src;
    select('#dragon-portrait').dataset.caption = caption;
    button.setAttribute('aria-pressed', String(awakened));
    button.textContent = awakened ? "Return to the guardian" : "Reveal the ember awakening";
  });
  const stories = {
    street: ["01 / The village beneath the snow", "A street becomes a journey.", "The gate at the end of the street gives a direction. Close-set facades, carts and snow create visual obstacles. The dragon and castle are distant landmarks: imagine a player's route toward them.", "Identify an entry point, a destination and an obstacle. How can you guide the eye without displaying an arrow?"],
    hero: ["02 / Balthazar Gorgath, the Burial Desecrator", "The desecrator seeks a passage.", "A former knight turned gravedigger and breaker of royal tombs, Balthazar Gorgath seeks the key to the gate of the kingdom of the dead. His lantern, working armor and burial tool create a heavy, practical silhouette. Patient, methodical and sarcastic, he seeks access to the dragon protector's treasure.", "Observe his defining features: human face, rounded armor, lantern and burial tool. How can this character stay recognizable in a different composition?"],
    guardian: ["03 / The treasure guardian", "Stakes inside the image.", "The horned dragon guards a heap of gold and gems. Claws, horns and the light from his mouth frame the treasure. In a game scene, this contrast can reveal the goal and what blocks access to it.", "Visually separate the reward, guardian and passage. Which element attracts your eye first?"],
    mount: ["Variant / Balthazar and the three-headed hydra", "Change the relationship to the world.", "Balthazar appears on a three-headed hydra above a treasure. Scale and pose change. Inspect the connection between rider and creature before deriving an asset or animation.", "Compare the lantern, rider's silhouette and three heads. Which anchors should another view of this mount retain?"],
    hydra: ["Variant / Balthazar faces the hydra", "The same world, a different tension.", "This Grok interpretation places Balthazar in front of the hydra. Orange fire and blue ice connect it to the other scenes, but the desecrator's pose and the creature need separate inspection.", "Count the heads and compare the pose with other variants. A coherent palette does not guarantee coherent geometry."],
  };
  all('[data-story]').forEach(button => button.addEventListener('click', () => {
    const content = stories[button.dataset.storyKey];
    select('#story-image').src = button.dataset.story;
    select('#story-image').alt = content[0];
    select('#story-caption').textContent = content[0];
    select('#story-title').textContent = content[1];
    select('#story-text').textContent = content[2];
    select('#story-objective').textContent = content[3];
    select('#story-enlarge').dataset.enlarge = button.dataset.story;
    select('#story-enlarge').dataset.caption = content[0];
    all('[data-story]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));

  const angle = select('#angle');
  const power = select('#power');
  const projectile = select('#projectile');
  const launch = select('#launch');
  const feedback = select('#siege-feedback');
  const difficulty = select('#difficulty');
  const height = select('#target-height');
  const wind = select('#wind-speed');
  const gust = select('#wind-gust');
  const period = select('#wind-period');
  const physics = globalThis.AtlasBallistics;
  let weapon = document.body.dataset.selectedWeapon === 'trebuchet' ? 'trebuchet' : 'catapult';
  let phase = Number(document.body.dataset.windPhase || '0.7');
  if (!Number.isFinite(phase)) phase = 0.7;
  let attempts = Math.max(0, Number(document.body.dataset.shotCount || 0)) || 0;
  let hits = Math.max(0, Number(document.body.dataset.hitCount || 0)) || 0;
  let frame = 0;
  let flying = false;
  const settings = () => ({
    speed:Number(power.value) / 100 * physics.maxSpeed(weapon, difficulty.value),
    angle:Number(angle.value),
    height:difficulty.value === 'initiation' ? 0 : Number(height.value),
    wind:difficulty.value === 'tempest' ? Number(wind.value) : 0,
    gust:difficulty.value === 'tempest' ? Number(gust.value) : 0,
    period:Number(period.value), phase,
    drag:difficulty.value === 'tempest' ? 0.12 : 0,
  });
  const point = sample => [50 + 3 * sample.x, 300 - 3 * sample.y];
  const trajectory = select('#trajectory');
  const baseExtent = [0, -80, 800, 340];
  const drawTerrain = (altitude, right) => {
    const contour = [0, 70, 96, 104, 155, 250].map(x => `${50 + 3 * x} ${300 - 3 * physics.terrain(x, altitude)}`);
    select('#terrain-line').setAttribute('d', `M0 300L${contour.join('L')}H${right}`);
    select('#terrain-fill').setAttribute('d', `M0 340V300L${contour.join('L')}H${right}V340H0Z`);
  };
  const fitScene = (samples, expandCurrent = false) => {
    const extent = [...baseExtent];
    const merge = values => {
      if (values.length !== 4 || !values.every(Number.isFinite)) return;
      extent[0] = Math.min(extent[0], values[0]);
      extent[1] = Math.min(extent[1], values[1]);
      extent[2] = Math.max(extent[2], values[2]);
      extent[3] = Math.max(extent[3], values[3]);
    };
    merge((select('#last-flight').dataset.extent || '').split(',').map(Number));
    if (expandCurrent) {
      const box = trajectory.viewBox.baseVal;
      merge([box.x, box.y, box.x + box.width, box.y + box.height]);
    }
    for (const sample of samples) {
      const [x, y] = point(sample);
      merge([x - 40, y - 25, x + 40, 340]);
    }
    trajectory.setAttribute('viewBox', `${extent[0]} ${extent[1]} ${extent[2] - extent[0]} ${extent[3] - extent[1]}`);
    drawTerrain(settings().height, extent[2]);
    select('#camera-note').hidden = extent.every((value, index) => value === baseExtent[index]);
    return extent;
  };
  const pathFor = samples => samples.filter((_, index) => index % 4 === 0 || index === samples.length - 1).map((sample, index) => `${index ? 'L' : 'M'}${point(sample).map(value => value.toFixed(2)).join(' ')}`).join(' ');
  const windLabel = value => `${value < -0.05 ? '←' : value > 0.05 ? '→' : '·'} ${Math.abs(value).toFixed(1)} m/s`;
  const updateScore = () => {
    document.body.dataset.shotCount = String(attempts);
    document.body.dataset.hitCount = String(hits);
    select('#shot-counter').textContent = `${attempts} shot${attempts > 1 ? 's' : ''} · ${hits} hit${hits > 1 ? 's' : ''}`;
  };
  const position = coordinates => {
    projectile.setAttribute('cx', String(coordinates[0]));
    projectile.setAttribute('cy', String(coordinates[1]));
  };
  const renderShot = (keepImpact = false) => {
    const config = settings();
    const result = physics.simulate(config);
    const storm = difficulty.value === 'tempest';
    select('#angle-output').textContent = `${angle.value}°`;
    select('#power-output').textContent = `${power.value} %`;
    if (!keepImpact) select('#range-output').textContent = storm ? "To measure" : `${result.impact.x.toFixed(1)} m`;
    select('#speed-output').textContent = `${config.speed.toFixed(1)} m/s`;
    select('#launcher-reserve').textContent = `Launcher capacity: ${physics.maxSpeed(weapon, difficulty.value)} m/s at 100%. An overpowered shot may overshoot, even into a headwind.`;
    select('#height-output').textContent = `${height.value} m`;
    select('#wind-output').textContent = windLabel(Number(wind.value));
    select('#gust-output').textContent = `${gust.value} m/s`;
    select('#period-output').textContent = `${Number(period.value).toFixed(1).replace('.', ',')} s`;
    select('#hill-controls').hidden = difficulty.value === 'initiation';
    select('#weather-controls').hidden = !storm;
    select('#terrain-readout').textContent = `100 m · altitude ${config.height} m`;
    select('#wind-readout').textContent = storm ? `Wind at launch ${windLabel(physics.windAt(0, config))}` : "No wind";
    drawTerrain(config.height, trajectory.viewBox.baseVal.x + trajectory.viewBox.baseVal.width);
    for (const id of ['#target-tower', '#target-marker']) select(id).setAttribute('transform', `translate(0 ${-3 * config.height})`);
    const preview = storm ? result.samples.filter(sample => sample.t <= 0.7) : result.samples;
    select('#flight-path').setAttribute('d', pathFor(preview));
    if (!keepImpact) fitScene(preview);
    select('#difficulty-help').textContent = {
      initiation:"Flat terrain, no wind: discover how angle and power affect the shot. The complete trajectory is visible.",
      relief:"The tower stands on a hill. A low shot hits the slope. Adjust angle and power to reach its base.",
      tempest:"Wind carries and slows the projectile. Observe direction and speed; gusts change during flight and between shots. Only the start of the trajectory is previewed.",
    }[difficulty.value];
    if (!keepImpact) position([50,300]);
    document.body.dataset.selectedWeapon = weapon;
    document.body.dataset.windPhase = String(phase);
    all('[data-weapon]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.weapon === weapon)));
    select('#new-scenario').disabled = flying || difficulty.value === 'initiation';
    updateScore();
  };
  const controls = disabled => {
    flying = disabled;
    launch.disabled = disabled;
    [angle, power, height, wind, gust, period, difficulty].forEach(input => { input.disabled = disabled; });
    select('#new-scenario').disabled = disabled || difficulty.value === 'initiation';
    all('[data-weapon]').forEach(button => { button.disabled = disabled; });
  };
  const resetShot = (clearTrace = false) => {
    cancelAnimationFrame(frame);
    controls(false);
    if (clearTrace) {
      select('#last-flight').setAttribute('d', '');
      delete select('#last-flight').dataset.extent;
    }
    renderShot();
    select('#target-ring').setAttribute('stroke', '#f8b46a');
    feedback.textContent = difficulty.value === 'tempest' ? "Observe the wind, then try a shot. The previous orange trace helps you correct the next attempt." : "Prepare your shot. The dotted line shows the trajectory to first contact with the terrain.";
  };
  [angle, power, height, wind, gust, period].forEach(input => input.addEventListener('input', () => { if (!flying) resetShot(input === height); }));
  difficulty.addEventListener('change', () => {
    attempts = 0; hits = 0; phase = 0.7;
    resetShot(true);
  });
  select('#new-scenario').addEventListener('click', () => {
    if (flying || difficulty.value === 'initiation') return;
    height.value = String(8 + Math.floor(Math.random() * 28));
    wind.value = String(Math.floor(Math.random() * 21) - 10);
    gust.value = String(1 + Math.floor(Math.random() * 6));
    period.value = (1.2 + Math.floor(Math.random() * 24) / 10).toFixed(1);
    phase = Math.random() * 2 * Math.PI;
    attempts = 0; hits = 0;
    resetShot(true);
  });
  all('[data-weapon]').forEach(button => button.addEventListener('click', () => {
    weapon = button.dataset.weapon;
    const image = select(`#asset-${weapon}`);
    select('#weapon-art').src = image.dataset.asset;
    select('#weapon-art').alt = image.dataset.assetTitle;
    resetShot();
  }));
  select('#reset-shot').addEventListener('click', () => resetShot(true));
  launch.addEventListener('click', () => {
    if (flying) return;
    const config = settings();
    const result = physics.simulate(config);
    controls(true);
    feedback.textContent = "Projectile in flight…";
    const finish = () => {
      position(point(result.impact));
      const hit = result.hit;
      const range = result.impact.x;
      attempts += 1;
      if (hit) hits += 1;
      select('#range-output').textContent = `${range.toFixed(1)} m`;
      select('#last-flight').setAttribute('d', pathFor(result.samples));
      delete select('#last-flight').dataset.extent;
      select('#last-flight').dataset.extent = fitScene(result.samples).join(',');
      feedback.textContent = hit ? `Target reached at ${range.toFixed(1)} m, elevation ${config.height} m. Mission complete!` : `Impact at ${range.toFixed(1)} m${result.impact.y > 0.1 ? " on the slope" : ''} : ${range < 100 ? "too short — increase power or raise the angle" : "too far — reduce power or adjust the angle"}.`;
      select('#target-ring').setAttribute('stroke', hit ? '#91edb4' : '#f8b46a');
      if (hit) completeMission('siege');
      controls(false);
      if (config.gust > 0) phase = (phase + 1.7) % (2 * Math.PI);
      renderShot(true);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    const start = performance.now();
    const animate = now => {
      const fraction = Math.max(0, Math.min(1, (now - start) / 1800));
      const time = result.impact.t * fraction;
      const sample = result.samples[Math.min(result.samples.length - 1, Math.floor(time * 120))];
      position(point(sample));
      fitScene([sample], true);
      if (difficulty.value === 'tempest') select('#wind-readout').textContent = `Vent en vol ${windLabel(physics.windAt(time, config))}`;
      if (fraction < 1) frame = requestAnimationFrame(animate); else finish();
    };
    frame = requestAnimationFrame(animate);
  });
  renderShot();

  const formatTime = value => {
    if (!Number.isFinite(value)) return '0:00';
    const seconds = Math.floor(Math.max(0, value));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60) % 60;
    return `${hours ? `${hours}:` : ''}${hours ? String(minutes).padStart(2, '0') : minutes}:${String(seconds % 60).padStart(2, '0')}`;
  };
  all('[data-player]').forEach(player => {
    const video = select('video', player);
    const tools = select('.player-tools', player);
    const empty = select('.player-empty', player);
    const play = select('[data-player-play]', player);
    const seek = select('[data-player-seek]', player);
    const time = select('[data-player-time]', player);
    const mute = select('[data-player-mute]', player);
    const raw = player.dataset.embedMode === 'raw';
    if (player.closest('#screening')) select('#watch-cinematic').hidden = raw;
    const refresh = () => {
      const loaded = Boolean(video.getAttribute('src'));
      player.classList.toggle('has-media', loaded);
      empty.hidden = loaded;
      tools.hidden = !loaded || raw;
      video.controls = loaded && !raw;
      play.textContent = video.paused ? '▶' : 'Ⅱ';
      play.setAttribute('aria-label', video.paused ? "Play video" : 'Mettre en pause');
      mute.textContent = video.muted ? 'Muet' : "Sound";
      mute.setAttribute('aria-label', video.muted ? "Unmute" : "Mute");
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      seek.disabled = !duration;
      seek.value = String(duration ? Math.round(video.currentTime / duration * 1000) : 0);
      time.textContent = `${formatTime(video.currentTime)} / ${formatTime(duration)}`;
    };
    ['loadedmetadata', 'durationchange', 'play', 'pause', 'timeupdate', 'ended', 'volumechange', 'emptied'].forEach(event => video.addEventListener(event, refresh));
    video.addEventListener('error', () => { notice.textContent = "This video cannot be played here. Try H.264 MP4 with AAC audio, or another format supported by your browser."; });
    play.addEventListener('click', async () => {
      try { if (video.paused) await video.play(); else video.pause(); }
      catch { notice.textContent = "Playback did not start. Use the native controls or check the file format."; }
    });
    seek.addEventListener('input', () => { if (Number.isFinite(video.duration) && video.duration > 0) video.currentTime = Number(seek.value) / 1000 * video.duration; });
    mute.addEventListener('click', () => { video.muted = !video.muted; });
    select('[data-player-speed]', player).addEventListener('change', event => { video.playbackRate = Number(event.target.value); });
    const fullscreen = select('[data-player-fullscreen]', player);
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen();
        else if (player.requestFullscreen) await player.requestFullscreen();
        else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
        else notice.textContent = "Fullscreen is available through the video's native controls when supported by your browser.";
      } catch { notice.textContent = "Use the fullscreen button in the video's native controls."; }
    });
    refresh();
  });

  // Keep this policy inside each app so portable HTML copies remain self-contained.
  function configureVideoPlayback() {
    const videos = [...document.querySelectorAll('video')];
    const simultaneous = document.getElementById('simultaneous-playback');
    const status = document.getElementById('video-playback-status');
    const pauseAll = document.getElementById('pause-all-videos');
    const compactScreen = matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 500px)');
    let desktopSimultaneous = true;
    let lastStarted = null;
    const playing = () => videos.filter(video => !video.paused && !video.ended);
    const exclusive = () => compactScreen.matches || !desktopSimultaneous;
    const refreshPauseButton = () => { pauseAll.disabled = playing().length === 0; };
    const keepOnePlaying = () => {
      const active = playing();
      const keep = active.includes(lastStarted) ? lastStarted : active[active.length - 1];
      active.filter(video => video !== keep).forEach(video => video.pause());
    };
    const focusVideoSound = video => {
      if (video.paused || video.muted || video.volume === 0) return;
      videos.filter(other => other !== video && !other.paused && !other.muted).forEach(other => { other.muted = true; });
    };
    const updateMode = () => {
      simultaneous.disabled = compactScreen.matches;
      simultaneous.checked = !compactScreen.matches && desktopSimultaneous;
      status.textContent = compactScreen.matches
        ? 'One video at a time on small screens.'
        : desktopSimultaneous
          ? 'Videos you start can play together. Sound stays on one video.'
          : 'Starting a video pauses the others.';
      if (exclusive()) keepOnePlaying();
      refreshPauseButton();
    };
    videos.forEach(video => {
      video.addEventListener('play', () => {
        lastStarted = video;
        if (exclusive()) keepOnePlaying();
        focusVideoSound(video);
        refreshPauseButton();
      });
      video.addEventListener('volumechange', () => focusVideoSound(video));
      ['pause', 'ended'].forEach(event => video.addEventListener(event, refreshPauseButton));
    });
    simultaneous.addEventListener('change', () => { desktopSimultaneous = simultaneous.checked; updateMode(); });
    pauseAll.addEventListener('click', () => { videos.forEach(video => video.pause()); refreshPauseButton(); });
    compactScreen.addEventListener('change', updateMode);
    updateMode();
  }
  configureVideoPlayback();

  const attachMedia = (kind, file) => {
    if (!file) return;
    const extensions = kind === 'video' ? /\.(mp4|webm|m4v|mov|ogv|ogg)$/i : /\.(mp3|wav|ogg|oga|m4a|aac|flac|webm)$/i;
    if (!(file.type.startsWith(`${kind}/`) || (!file.type && extensions.test(file.name)))) {
      notice.textContent = `Choose a supported ${kind === 'video' ? "video" : 'audio'} file.`;
      return;
    }
    const element = select(kind === 'video' ? '#screening [data-player] video' : '.audio-panel audio');
    element.pause();
    const oldURL = mediaURLs.get(kind);
    if (oldURL) URL.revokeObjectURL(oldURL);
    const url = URL.createObjectURL(file);
    mediaURLs.set(kind, url);
    mediaFiles.set(kind, file);
    element.src = url;
    element.load();
    if (kind === 'video') {
      const player = element.closest('[data-player]');
      player.classList.add('has-media');
      select('.player-empty', player).hidden = true;
      const raw = player.dataset.embedMode === 'raw';
      select('.player-tools', player).hidden = raw;
      element.controls = !raw;
      const caption = select('[data-player-caption]', player);
      caption.hidden = false;
      caption.textContent = file.name;
    } else {
      select('.audio-panel').hidden = false;
      element.controls = element.dataset.embedMode !== 'raw';
      select('#audio-caption').textContent = file.name;
      all('[data-track]').forEach(button => button.setAttribute('aria-pressed', 'false'));
    }
    notice.textContent = `${file.name} added (${(file.size / 1048576).toFixed(1)} MB). Export the document to keep this file with it.`;
  };
  select('#video-file').addEventListener('change', event => attachMedia('video', event.target.files[0]));
  select('#audio-file').addEventListener('change', event => attachMedia('audio', event.target.files[0]));
  select('.track-list').hidden = select('.audio-panel audio').dataset.embedMode === 'raw';
  all('[data-track]').forEach(button => button.addEventListener('click', () => {
    const audio = select('.audio-panel audio');
    audio.pause();
    const oldURL = mediaURLs.get('audio');
    if (oldURL) URL.revokeObjectURL(oldURL);
    mediaURLs.delete('audio');
    mediaFiles.delete('audio');
    audio.src = button.dataset.track;
    audio.controls = audio.dataset.embedMode !== 'raw';
    audio.load();
    select('#audio-caption').textContent = button.dataset.trackTitle;
    all('[data-track]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  select('#watch-cinematic').addEventListener('click', async () => {
    select('#screening').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    try { await select('#screening [data-player] video').play(); }
    catch { notice.textContent = "Start the cinematic with the player's controls."; }
  });
  window.addEventListener('pagehide', () => mediaURLs.forEach(url => URL.revokeObjectURL(url)));

  const readDataURL = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("A resource could not be read."));
    reader.readAsDataURL(blob);
  });
  const fetchLocal = async path => {
    const response = await fetch(new URL(path, document.baseURI));
    if (!response.ok) throw new Error(`Resource unavailable: ${path}`);
    return response;
  };
  const download = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const exportButton = select('#export-page');
  const exportStatus = select('#export-status');
  exportButton.addEventListener('click', async () => {
    exportButton.disabled = true;
    exportStatus.textContent = "Preparing resources and players…";
    try {
      const clone = document.documentElement.cloneNode(true);
      all('input', document).forEach((input, index) => {
        const copied = all('input', clone)[index];
        if (input.type === 'checkbox' || input.type === 'radio') copied.toggleAttribute('checked', input.checked);
        if (input.type !== 'file') copied.setAttribute('value', input.value);
      });
      all('select', document).forEach((input, index) => {
        all('option', all('select', clone)[index]).forEach(option => option.toggleAttribute('selected', option.value === input.value));
      });
      const dataCache = new Map();
      const inlineResource = async path => {
        if (path.startsWith('data:')) return path;
        if (!dataCache.has(path)) dataCache.set(path, fetchLocal(path).then(response => response.blob()).then(readDataURL));
        return dataCache.get(path);
      };
      for (const link of all('link[rel=stylesheet]', clone)) {
        const css = await (await fetchLocal(link.getAttribute('href'))).text();
        const style = document.createElement('style');
        style.textContent = css.replace(/<\/style/gi, '<\\/style');
        link.replaceWith(style);
      }
      for (const link of all('link[rel=icon][href]', clone)) link.setAttribute('href', await inlineResource(link.getAttribute('href')));
      for (const script of all('script[src]', clone)) {
        const js = await (await fetchLocal(script.getAttribute('src'))).text();
        script.removeAttribute('src');
        script.textContent = js.replace(/<\/script/gi, '<\\/script');
      }
      for (const image of all('img[src]', clone)) image.setAttribute('src', await inlineResource(image.getAttribute('src')));
      for (const element of all('[poster]', clone)) element.setAttribute('poster', await inlineResource(element.getAttribute('poster')));
      for (const element of all('[data-enlarge]', clone)) element.setAttribute('data-enlarge', await inlineResource(element.dataset.enlarge));
      for (const link of all('[data-capture-source]', clone)) link.setAttribute('href', await inlineResource(link.getAttribute('href')));
      select('#dialog-capture-download', clone).removeAttribute('href');
      for (const attribute of ['data-asset', 'data-track', 'data-normal', 'data-awakened', 'data-story']) {
        for (const element of all(`[${attribute}]`, clone)) element.setAttribute(attribute, await inlineResource(element.getAttribute(attribute)));
      }
      for (const kind of ['video', 'audio']) {
        const mode = select(`input[name="${kind}-embed"]:checked`).value;
        const elements = kind === 'video' ? all('[data-player] video', clone) : [select('audio', clone)];
        for (const element of elements) {
          const file = kind === 'audio' || element.closest('#screening') ? mediaFiles.get(kind) : null;
          if (file) element.setAttribute('src', await readDataURL(file));
          else if ((element.getAttribute('src') || '').startsWith('blob:')) throw new Error("A temporary media item cannot be exported. Add the file again.");
          else if (element.hasAttribute('src')) element.setAttribute('src', await inlineResource(element.getAttribute('src')));
          if (kind === 'video') {
            const player = element.closest('[data-player]');
            player.dataset.embedMode = mode;
            select('.player-tools', player).hidden = mode === 'raw' || !element.hasAttribute('src');
            select('#watch-cinematic', clone).hidden = mode === 'raw';
          } else {
            element.dataset.embedMode = mode;
            select('.track-list', clone).hidden = mode === 'raw';
          }
          element.toggleAttribute('controls', mode === 'player' && element.hasAttribute('src'));
        }
      }
      select('#image-dialog', clone).removeAttribute('open');
      select('#export-page', clone).removeAttribute('disabled');
      all('#siege button, #siege input, #siege select', clone).forEach(element => element.removeAttribute('disabled'));
      select('#export-status', clone).textContent = "Standalone document: images, added media and players included.";
      select('#media-notice', clone).textContent = "Added media are included in this HTML document.";
      const html = '<!doctype html>\n' + clone.outerHTML;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      download(blob, "citadels-of-the-storm-my-edition.html");
      exportStatus.textContent = `Document exported (${(blob.size / 1048576).toFixed(1)} MB), including resources and selected embedding modes.`;
    } catch (error) {
      exportStatus.textContent = location.protocol === 'file:' && !document.body.dataset.standalone ? "To export with your media, serve this page over HTTP or use an already exported standalone copy." : `Export interrompu : ${error.message}`;
    } finally { exportButton.disabled = false; }
  });
document.querySelectorAll('[data-print-page]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();window.print();}));
})();
