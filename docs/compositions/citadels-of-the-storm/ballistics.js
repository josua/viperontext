/* Local game physics, SI units. No DOM, dependency or random draw in flight. */
(() => {
  'use strict';
  const gravity = 9.81;
  const maxSpeed = (weapon, difficulty) => {
    if (!['catapult', 'trebuchet'].includes(weapon) || !['initiation', 'relief', 'tempest'].includes(difficulty)) throw new Error('Lanceur ou difficulté invalide.');
    return difficulty === 'initiation' ? (weapon === 'trebuchet' ? 46 : 36) : (weapon === 'trebuchet' ? 80 : 65);
  };
  const terrain = (x, height) => {
    if (x <= 70 || x >= 155) return 0;
    if (x < 96) return height * (x - 70) / 26;
    if (x <= 104) return height;
    return height * (155 - x) / 51;
  };
  const windAt = (time, config) => config.wind + config.gust * Math.sin(2 * Math.PI * time / config.period + config.phase);
  const derivative = (state, time, config) => [state[2], state[3], config.drag * (windAt(time, config) - state[2]), -gravity - config.drag * state[3]];
  const step = (state, time, delta, config) => {
    const add = (values, scale) => state.map((value, index) => value + values[index] * scale);
    const a = derivative(state, time, config);
    const b = derivative(add(a, delta / 2), time + delta / 2, config);
    const c = derivative(add(b, delta / 2), time + delta / 2, config);
    const d = derivative(add(c, delta), time + delta, config);
    return state.map((value, index) => value + delta * (a[index] + 2 * b[index] + 2 * c[index] + d[index]) / 6);
  };
  const simulate = ({speed, angle, height = 0, wind = 0, gust = 0, period = 2, phase = 0, drag = 0, dt = 1 / 120}) => {
    const values = [speed, angle, height, wind, gust, period, phase, drag, dt];
    if (!values.every(Number.isFinite) || speed <= 0 || angle <= 0 || angle >= 90 || height < 0 || height > 55 || gust < 0 || period <= 0 || drag < 0 || dt <= 0 || dt > 1 / 30) throw new Error('Paramètres de tir invalides.');
    const theta = angle * Math.PI / 180;
    const config = {wind, gust, period, phase, drag};
    let state = [0, 0, speed * Math.cos(theta), speed * Math.sin(theta)];
    let time = 0;
    const sample = (s, t) => ({t, x:s[0], y:s[1], vx:s[2], vy:s[3], wind:windAt(t, config)});
    const samples = [sample(state, time)];
    while (time < 30) {
      const next = step(state, time, dt, config);
      if (next[1] <= terrain(next[0], height)) {
        // Resolve the first ground contact inside this integration step.
        let low = 0, high = dt;
        for (let i = 0; i < 24; i++) {
          const middle = (low + high) / 2;
          const candidate = step(state, time, middle, config);
          if (candidate[1] > terrain(candidate[0], height)) low = middle; else high = middle;
        }
        state = step(state, time, high, config);
        time += high;
        state[1] = terrain(state[0], height);
        const impact = sample(state, time);
        samples.push(impact);
        return {samples, impact, speed, height, hit:Math.abs(impact.x - 100) <= 4};
      }
      state = next;
      time += dt;
      samples.push(sample(state, time));
    }
    throw new Error('Le tir dépasse la durée de simulation.');
  };
  globalThis.AtlasBallistics = Object.freeze({simulate, terrain, windAt, maxSpeed, gravity});
})();
