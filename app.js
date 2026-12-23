'use strict';

const { config, dishes } = window.DINNER_DATA;
const christmas = 'Xmas Day';
const zones = ['Large oven', 'Small oven', 'DRAWER', 'STOVE', 'COUNTER', 'PREP', 'TABLE'];
const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const wrap = n => ((n % 1440) + 1440) % 1440;
const pad = n => String(n).padStart(2, '0');
const clock = n => `${Math.floor(wrap(n) / 60) % 12 || 12}:${pad(wrap(n) % 60)} ${wrap(n) < 720 ? 'AM' : 'PM'}`;
const range = (start, end) => `${clock(start)} – ${clock(end)}`;
const badge = step => step.oven ? `${step.oven.toUpperCase()} ${step.temp}°F` : step.zone;

function findConflicts(steps) {
  const conflicts = [];
  const oven = steps.filter(s => s.zone === 'OVEN');
  for (let i = 0; i < oven.length; i++) {
    const a = oven[i];
    for (let j = i + 1; j < oven.length && oven[j].startMin < a.endMin; j++) {
      const b = oven[j];
      if (a.oven !== b.oven || a.temp === b.temp) continue;
      a.collision = b.collision = true;
      conflicts.push({ type: 'oven', timeRange: range(b.startMin, Math.min(a.endMin, b.endMin)),
        message: `${a.appliance}: ${a.dish} needs ${a.temp}°F and ${b.dish} needs ${b.temp}°F.` });
    }
  }

  // Counts only change at a boundary. End times are exclusive.
  function capacity(type, tasks, limit, resource) {
    const times = [...new Set(tasks.flatMap(s => [s.startMin, s.endMin]))].sort((a, b) => a - b);
    let start;
    let peak = 0;
    for (const t of times) {
      const count = tasks.filter(s => s.startMin <= t && t < s.endMin).length;
      if (count > limit) {
        if (start === undefined) start = t;
        peak = Math.max(peak, count);
      } else if (start !== undefined) {
        conflicts.push({ type, timeRange: range(start, t), message: `Up to ${peak} ${resource} needed, ${limit} available.` });
        start = undefined;
        peak = 0;
      }
    }
  }
  capacity('burner', steps.filter(s => s.zone === 'STOVE'), config.burners, 'burners');
  capacity('active', steps.filter(s => s.active), config.cooks, 'cooks');
  return conflicts;
}

function groupRows(names, key, timeline) {
  return names.map(name => {
    const lanes = [];
    for (const step of timeline) {
      if (step[key] !== name) continue;
      const lane = lanes.find(row => row[row.length - 1].endMin <= step.startMin);
      if (lane) lane.push(step);
      else lanes.push([step]);
    }
    return { name, lanes };
  }).filter(row => row.lanes.length);
}

function compile(day, serveTime) {
  const dinner = minutes(serveTime);
  const menu = dishes.filter(d => d.day === day);
  const timeline = [];
  menu.forEach((dish, color) => {
    let cursor = dinner + dish.finishOffset;
    for (let i = dish.steps.length - 1; i >= 0; i--) {
      const step = dish.steps[i];
      const endMin = step.finishOffset === undefined ? cursor : dinner + step.finishOffset;
      cursor = endMin - step.mins;
      const appliance = step.oven ? `${step.oven} oven` : step.zone;
      timeline.push({ cook: dish.cook, ...step, dish: dish.name, appliance, color, startMin: cursor, endMin });
    }
  });
  timeline.sort((a, b) => a.startMin - b.startMin);
  const minStart = Math.floor(timeline[0].startMin / 60) * 60;
  const maxEnd = Math.ceil(Math.max(...timeline.map(s => s.endMin)) / 60) * 60;
  const totalMins = maxEnd - minStart;
  // Keep each bar and its scale in the same snapshot when the hour bounds change.
  for (const step of timeline) {
    step.layout = { left: `${100 * (step.startMin - minStart) / totalMins}%`, width: `${100 * step.mins / totalMins}%` };
  }
  return {
    timeline, minStart, maxEnd, totalMins, dinner,
    roast: timeline.find(step => step.id === 'rib-roast'),
    sear: timeline.find(step => step.id === 'rib-sear'),
    byDish: groupRows(menu.map(d => d.name), 'dish', timeline),
    byZone: groupRows(zones, 'appliance', timeline),
    byCook: groupRows([...new Set(timeline.map(s => s.cook))].sort(), 'cook', timeline),
    conflicts: day === christmas ? findConflicts(timeline) : []
  };
}

document.addEventListener('alpine:init', () => {
  Alpine.data('planner', function () {
    const wide = matchMedia('(min-width: 900px)');
    let wakeLock;
    return {
      config, day: christmas, desktop: wide.matches, chartChoice: null, zoomed: false,
      group: 'byDish', filter: 'All', hideDone: false, selected: null, tools: false,
      nowMinutes: 0, awake: false, notice: '', copied: false,
      serveTime: this.$persist(config.defaultServeTime).as('christmas.rib.serve'),
      completedIds: this.$persist([]).as('christmas.rib.done'),
      planningMode: this.$persist(true).as('christmas.planning'),
      clock, range, badge,
      init() {
        const query = new URLSearchParams(location.search).get('serve');
        if (/^([01]\d|2[0-3]):[0-5]\d$/.test(query)) this.serveTime = query;
        this.refresh();
        wide.addListener(event => {
          this.desktop = event.matches;
          this.selected = null;
          this.tools = this.zoomed = false;
        });
        const tick = () => {
          const now = new Date();
          this.nowMinutes = now.getHours() * 60 + now.getMinutes();
        };
        tick();
        setInterval(tick, 30000);
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden) {
            tick();
            if (this.awake && !wakeLock) this.requestWake();
          }
        });
      },
      refresh() {
        this.selected = null;
        this.plan = compile(this.day, this.serveTime);
      },
      chooseDay(day) {
        this.day = day;
        this.filter = 'All';
        this.refresh();
        window.scrollTo(0, 0);
      },
      shiftServeTime(deltaMins) {
        const n = wrap(minutes(this.serveTime) + deltaMins);
        this.serveTime = `${pad(Math.floor(n / 60))}:${pad(n % 60)}`;
        this.refresh();
        if (new URLSearchParams(location.search).has('serve')) history.replaceState(null, '', this.link());
      },
      link() {
        const url = new URL(location.href);
        url.searchParams.set('serve', this.serveTime);
        return url.href.replace(/(serve=\d\d)%3A/, '$1:');
      },
      async copyLink() {
        const url = this.link();
        try {
          await navigator.clipboard.writeText(url);
          this.copied = true;
          setTimeout(() => { this.copied = false; }, 2000);
        } catch {
          window.prompt('Copy this dinner link:', url);
        }
      },
      async requestWake() {
        try {
          wakeLock = await navigator.wakeLock.request('screen');
          this.awake = true;
          this.notice = '';
          wakeLock.addEventListener('release', () => {
            wakeLock = null;
            if (!document.hidden) this.awake = false;
          });
        } catch {
          this.awake = false;
          this.notice = 'Keep Awake is unavailable. Check your screen timeout settings.';
        }
      },
      async toggleWake() {
        if (!this.awake) return this.requestWake();
        this.awake = false;
        if (wakeLock) await wakeLock.release();
      },
      reset() {
        if (confirm('Clear all dinner checkoffs?')) this.completedIds = [];
      },
      get chart() { return this.chartChoice === null ? this.desktop : this.chartChoice; },
      showChart(show) {
        this.chartChoice = show;
        this.selected = null;
        this.tools = this.zoomed = false;
        if (!this.desktop) window.scrollTo(0, 0);
      },
      get ticks() {
        const interval = this.zoomed ? 15 : 60;
        const { minStart, totalMins } = this.plan;
        return Array.from({ length: totalMins / interval + 1 }, (_, i) => minStart + interval * i);
      },
      focusDinner() {
        if (this.desktop) return;
        const scroller = this.$refs.timeline;
        const axis = this.$refs.axis;
        const fraction = (this.plan.dinner - this.plan.minStart) / this.plan.totalMins;
        scroller.scrollLeft = axis.clientWidth * fraction - (scroller.clientWidth - axis.offsetLeft) * 0.8;
      },
      toggleZoom() {
        const scroller = this.$refs.timeline;
        const axis = this.$refs.axis;
        const centre = (scroller.clientWidth - axis.offsetLeft) / 2;
        const fraction = (scroller.scrollLeft + centre) / axis.clientWidth;
        this.zoomed = !this.zoomed;
        this.$nextTick(() => { scroller.scrollLeft = fraction * axis.clientWidth - centre; });
      },
      get done() { return this.plan.timeline.filter(s => this.completedIds.includes(s.id)).length; },
      get visibleSteps() {
        return this.plan.timeline.filter(s => (!this.hideDone || !this.completedIds.includes(s.id)) &&
          (this.filter === 'All' || (this.filter === 'Active Only' ? s.active : s.zone === this.filter.toUpperCase())));
      },
      get now() {
        // A very early dinner can start on the previous evening.
        return this.nowMinutes > this.plan.maxEnd && this.plan.minStart < 0 ? this.nowMinutes - 1440 : this.nowMinutes;
      },
      jump() {
        const list = this.visibleSteps;
        const target = list.find(s => s.endMin > this.now) || list[list.length - 1];
        if (target) document.getElementById(target.id).scrollIntoView({ block: 'center' });
      },
      position(n) { return `${100 * (n - this.plan.minStart) / this.plan.totalMins}%`; },
      label(step) {
        return `${this.group === 'byDish' ? step.task : step.dish}${step.temp ? ` · ${step.temp}°F` : ''}`;
      }
    };
  });
});
