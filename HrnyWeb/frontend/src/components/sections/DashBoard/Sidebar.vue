<script setup>
import profileImage from "@/assets/img/HrnyGranny.png"

defineProps({
  collapsed: {
    type: Boolean,
    default: false,
  },
  activeView: {
    type: String,
    default: "overview",
  },
})

defineEmits(["toggle", "navigate"])
</script>

<template>
  <aside
    class="dashboard__sidebar"
    :class="{ 'dashboard__sidebar--collapsed': collapsed }"
  >
    <div class="dashboard__sidebar-top">
      <a class="dashboard__brand" href="/HrnyWeb/" aria-label="HrnyGranny home">
        <img
          class="dashboard__brand-mark"
          :src="profileImage"
          alt=""
        />
        <span class="dashboard__brand-name">Dashboard</span>
      </a>

      <button
        class="dashboard__sidebar-toggle"
        type="button"
        :aria-expanded="!collapsed"
        :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        @click="$emit('toggle')"
      >
        <span class="dashboard__sidebar-toggle-icon" aria-hidden="true">
          {{ collapsed ? ">" : "<" }}
        </span>
      </button>
    </div>

    <nav class="dashboard__menu" aria-label="Dashboard navigation">
      <button
        class="dashboard__menu-link"
        :class="{ 'dashboard__menu-link--active': activeView === 'overview' }"
        type="button"
        :aria-current="activeView === 'overview' ? 'page' : undefined"
        title="Overview"
        @click="$emit('navigate', 'overview')"
      >
        <span class="dashboard__menu-icon" aria-hidden="true">
          <svg
            class="dashboard__menu-glyph"
            viewBox="0 0 24 24"
            focusable="false"
          >
            <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6" />
          </svg>
        </span>
        <span class="dashboard__menu-text">Home</span>
      </button>
      <span class="dashboard__menu-label">Applications</span>
      <button
        class="dashboard__menu-link"
        :class="{ 'dashboard__menu-link--active': activeView === 'storage' }"
        type="button"
        :aria-current="activeView === 'storage' ? 'page' : undefined"
        title="Storage"
        @click="$emit('navigate', 'storage')"
      >
        <span class="dashboard__menu-icon" aria-hidden="true">
          <svg
            class="dashboard__menu-glyph"
            viewBox="0 0 24 24"
            focusable="false"
          >
            <path d="M5 4h14v16H5zM5 10h14M5 15h14M8 7h1M8 12h1M8 17h1" />
          </svg>
        </span>
        <span class="dashboard__menu-text">Storage</span>
      </button>
      <button
        class="dashboard__menu-link"
        :class="{ 'dashboard__menu-link--active': activeView === 'coming-soon-01' }"
        type="button"
        :aria-current="activeView === 'coming-soon-01' ? 'page' : undefined"
        title="Coming soon 01"
        @click="$emit('navigate', 'coming-soon-01')"
      >
        <span class="dashboard__menu-icon" aria-hidden="true">+</span>
        <span class="dashboard__menu-text">Coming soon 01</span>
      </button>
      <button
        class="dashboard__menu-link"
        :class="{ 'dashboard__menu-link--active': activeView === 'coming-soon-02' }"
        type="button"
        :aria-current="activeView === 'coming-soon-02' ? 'page' : undefined"
        title="Coming soon 02"
        @click="$emit('navigate', 'coming-soon-02')"
      >
        <span class="dashboard__menu-icon" aria-hidden="true">?</span>
        <span class="dashboard__menu-text">Coming soon 02</span>
      </button>
    </nav>

    <span class="dashboard__version">v0.1</span>
  </aside>
</template>

<style scoped>
.dashboard__sidebar {
  position: sticky;
  top: 16px;
  display: flex;
  align-self: start;
  flex-direction: column;
  gap: 42px;
  width: 100%;
  height: calc(100dvh - 32px);
  min-height: 0;
  padding: 22px 16px;
  color: var(--ui-ink);
  background-color: color-mix(in srgb, var(--ui-surface) 96%, transparent);
  border: 2px solid var(--ui-ink);
  box-shadow:
    0 -4px rgba(0, 0, 0, 0.25) inset,
    0 4px rgba(255, 255, 255, 0.65) inset,
    0 6px 0 rgba(0, 0, 0, 0.3);
  transition: padding 180ms ease;
}

.dashboard__sidebar--collapsed {
  padding-right: 12px;
  padding-left: 12px;
}

.dashboard__sidebar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dashboard__brand {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
  color: inherit;
  font-family: var(--ui-font-display);
  font-size: 10px;
  text-decoration: none;
}

.dashboard__brand-mark {
  display: block;
  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.dashboard__brand-name {
  overflow: hidden;
  color: var(--ui-ink);
  font-family: var(--ui-font-display);
  font-size: 14px;
  white-space: nowrap;
}

.dashboard__sidebar-toggle {
  position: absolute;
  z-index: 1;
  top: 50%;
  right: -15px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 50px;
  padding: 0;
  color: var(--ui-white);
  background-color: var(--ui-primary);
  border: 2px solid var(--ui-ink);
  box-shadow:
    0 -3px var(--ui-primary-hi) inset,
    0 3px var(--ui-primary-lo) inset,
    0 4px 0 rgba(0, 0, 0, 0.25);
  font-family: var(--ui-font-display);
  font-size: 11px;
  cursor: pointer;
  transform: translateY(-50%);
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.dashboard__sidebar-toggle:hover {
  transform: translateY(calc(-50% - 1px));
}

.dashboard__sidebar-toggle:active {
  transform: translateY(calc(-50% + 2px));
  box-shadow:
    0 -2px var(--ui-primary-hi) inset,
    0 2px var(--ui-primary-lo) inset,
    0 1px 0 rgba(0, 0, 0, 0.25);
}

.dashboard__sidebar-toggle:focus-visible,
.dashboard__menu-link:focus-visible {
  outline: 2px solid var(--ui-focus);
  outline-offset: 3px;
}

.dashboard__menu {
  display: grid;
  justify-items: stretch;
  gap: 10px;
}

.dashboard__menu-link {
  display: flex;
  min-height: 48px;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  color: var(--ui-ink);
  background: var(--ui-surface);
  border: 2px solid var(--ui-ink);
  box-shadow:
    0 -2px rgba(0, 0, 0, 0.2) inset,
    0 2px rgba(255, 255, 255, 0.55) inset,
    0 3px 0 rgba(0, 0, 0, 0.2);
  font-family: var(--ui-font-label);
  font-size: 9px;
  text-align: left;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 120ms cubic-bezier(0, 0.8, 0.26, 0.99),
    background-color 120ms cubic-bezier(0, 0.8, 0.26, 0.99);
}

.dashboard__menu-icon {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  place-items: center;
  color: var(--ui-ink);
  background: var(--ui-gold);
  border: 2px solid var(--ui-ink);
  box-shadow:
    0 -3px var(--ui-gold-lo) inset,
    0 3px var(--ui-gold-hi) inset,
    -3px 0 var(--ui-gold-hi) inset,
    3px 0 var(--ui-gold-lo) inset;
  font-family: var(--ui-font-display);
  font-size: 13px;
}

.dashboard__menu-glyph {
  display: block;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: square;
  stroke-linejoin: miter;
  shape-rendering: crispEdges;
}

.dashboard__menu-text {
  overflow: hidden;
  white-space: nowrap;
}

.dashboard__menu-label {
  margin: 14px 0 0 10px;
  color: var(--ui-footer-muted);
  font-family: var(--ui-font-label);
  font-size: 8px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.dashboard__menu-link:hover {
  background: color-mix(in srgb, var(--ui-gold) 55%, var(--ui-surface));
  transform: translateY(-2px);
}

.dashboard__menu-link--active {
  background: var(--ui-gold);
}

.dashboard__menu-link:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2);
}

.dashboard__version {
  width: 100%;
  margin-top: auto;
  color: var(--ui-footer-muted);
  font-family: var(--ui-font-label);
  font-size: 9px;
  text-align: center;
}

.dashboard__sidebar--collapsed .dashboard__brand-name,
.dashboard__sidebar--collapsed .dashboard__menu-label,
.dashboard__sidebar--collapsed .dashboard__menu-text,
.dashboard__sidebar--collapsed .dashboard__version {
  display: none;
}

.dashboard__sidebar--collapsed .dashboard__sidebar-top {
  flex-direction: column;
}

.dashboard__sidebar--collapsed .dashboard__menu-link {
  justify-content: center;
  width: 48px;
  min-height: 48px;
  padding: 5px;
}

@media (max-width: 760px) {
  .dashboard__sidebar {
    position: relative;
    z-index: 2;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    width: 100%;
    height: auto;
    min-height: 0;
    padding: 10px 14px;
    border: 2px solid var(--ui-ink);
  }

  .dashboard__sidebar--collapsed {
    width: 100%;
    padding: 10px 14px;
  }

  .dashboard__sidebar-top {
    flex: 0 0 auto;
    gap: 12px;
  }

  .dashboard__sidebar--collapsed .dashboard__sidebar-top {
    flex-direction: row;
  }

  .dashboard__sidebar-toggle {
    position: static;
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    order: 2;
    transform: none;
  }

  .dashboard__sidebar-toggle:hover {
    transform: translateY(-1px);
  }

  .dashboard__sidebar-toggle:active {
    transform: translateY(2px);
  }

  .dashboard__menu {
    display: flex;
    gap: 4px;
    margin-left: auto;
  }

  .dashboard__menu-link {
    min-height: 36px;
    gap: 7px;
    padding: 8px;
    font-size: 8px;
  }

  .dashboard__sidebar--collapsed .dashboard__menu-link {
    justify-content: flex-start;
    padding: 8px;
  }

  .dashboard__sidebar--collapsed .dashboard__menu-text {
    display: none;
  }

  .dashboard__menu-label,
  .dashboard__version {
    display: none;
  }
}

@media (max-width: 420px) {
  .dashboard__sidebar {
    gap: 8px;
  }

  .dashboard__brand-name {
    display: none;
  }
}
</style>
