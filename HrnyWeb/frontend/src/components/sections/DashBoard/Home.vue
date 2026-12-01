<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue"

import Button from "@/components/ui/Button.vue"
import Card from "@/components/ui/Card.vue"
import Note from "./Note.vue"
import Sidebar from "./Sidebar.vue"
import Storage from "./Storage.vue"

const isConnected = ref(false)
const note = ref("")
const activeView = ref("overview")

const applications = [
  {
    id: "storage",
    name: "Storage",
    category: "APPLICATION",
    description: "Your files and saved data will appear here.",
    action: "Open Storage",
  },
  {
    id: "coming-soon-01",
    name: "Coming soon 01",
    category: "COMING SOON",
    description: "This application will be available here soon.",
    action: "Preview",
  },
  {
    id: "coming-soon-02",
    name: "Coming soon 02",
    category: "COMING SOON",
    description: "This application will be available here soon.",
    action: "Preview",
  },
]

const selectedApplication = computed(() =>
  applications.find((application) => application.id === activeView.value),
)

const mobileViewport = typeof window !== "undefined" && typeof window.matchMedia === "function"
  ? window.matchMedia("(max-width: 760px)")
  : null
const isSidebarCollapsed = ref(mobileViewport?.matches ?? false)

function syncSidebarWithViewport(event) {
  isSidebarCollapsed.value = event.matches
}

onMounted(() => {
  mobileViewport?.addEventListener("change", syncSidebarWithViewport)
})

onBeforeUnmount(() => {
  mobileViewport?.removeEventListener("change", syncSidebarWithViewport)
})
</script>

<template>
  <main
    class="dashboard"
    :class="{ 'dashboard--sidebar-collapsed': isSidebarCollapsed }"
  >
    <Sidebar
      :collapsed="isSidebarCollapsed"
      :active-view="activeView"
      @toggle="isSidebarCollapsed = !isSidebarCollapsed"
      @navigate="activeView = $event"
    />

    <section class="dashboard__content">
      <header class="dashboard__header">
        <div>
          <span class="dashboard__eyebrow">PLAYER ZONE</span>
          <h1>Control room</h1>
        </div>

        <Button
          class="dashboard__connect"
          @click="isConnected = !isConnected"
        >
          <span
            class="dashboard__status-dot"
            :class="{ 'dashboard__status-dot--online': isConnected }"
            aria-hidden="true"
          ></span>
          {{ isConnected ? "Connected" : "Connect server" }}
        </Button>
      </header>

      <template v-if="activeView === 'overview'">
        <section class="dashboard__intro">
          <p>Welcome back, player.</p>
          <span>Here is your current world status.</span>
        </section>

        <Note v-model="note" />

        <section class="dashboard__applications">
          <header class="dashboard__section-heading">
            <div>
              <span class="dashboard__eyebrow">YOUR TOOLKIT</span>
              <h2>Applications</h2>
            </div>
            <span class="dashboard__app-count">03 APPS</span>
          </header>

          <div class="dashboard__app-grid">
            <Card
              v-for="application in applications"
              :key="application.id"
              :title="application.name"
              :chip="application.category"
            >
              <div class="dashboard__app-content">
                <p>{{ application.description }}</p>
                <Button
                  type="button"
                  @click="activeView = application.id"
                >
                  {{ application.action }}
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </template>

      <Storage v-else-if="activeView === 'storage'" />

      <Card
        v-else
        class="dashboard__application-view"
        :title="selectedApplication.name"
        :chip="selectedApplication.category"
      >
        <p>{{ selectedApplication.description }}</p>
      </Card>
    </section>
  </main>
</template>

<style scoped>
.dashboard {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: 100dvh;
  width: 100%;
  max-width: 100%;
  padding: 16px;
  box-sizing: border-box;
  gap: 16px;
  color: var(--ui-ink);
  background-color: var(--ui-surface-sunken);
  background-image:
    linear-gradient(rgba(109, 85, 38, 0.08) 2px, transparent 2px),
    linear-gradient(90deg, rgba(109, 85, 38, 0.08) 2px, transparent 2px);
  background-size: 32px 32px;
  transition: grid-template-columns 180ms ease;
}

.dashboard--sidebar-collapsed {
  grid-template-columns: 76px minmax(0, 1fr);
}

.dashboard__content {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: calc(100dvh - 32px);
  padding: 28px clamp(18px, 4vw, 56px) 0;
  margin: 0;
  gap: 0;
  box-sizing: border-box;
}

.dashboard__content :deep(.ui-card) {
  max-width: none;
}

.dashboard__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 28px;
  border-bottom: 2px solid color-mix(in srgb, var(--ui-muted) 45%, transparent);
}

.dashboard__eyebrow {
  color: var(--ui-muted);
  font-family: var(--ui-font-label);
  font-size: 9px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.dashboard__header h1 {
  margin: 8px 0 0;
  color: var(--ui-ink);
  font-family: var(--ui-font-display);
  font-size: clamp(18px, 3vw, 28px);
  line-height: 1.4;
}

.dashboard__connect {
  min-height: 42px;
  padding: 10px 14px;
  font-size: 9px;
}

.dashboard__status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  background: var(--ui-gold);
  border: 1px solid var(--ui-ink);
  vertical-align: middle;
}

.dashboard__status-dot--online {
  background: var(--ui-primary);
}

.dashboard__intro {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 18px;
  padding: 34px 0 20px;
}

.dashboard__intro p {
  margin: 0;
  color: var(--ui-ink);
  font-size: 25px;
}

.dashboard__intro span {
  color: var(--ui-muted);
  font-size: 18px;
}

.dashboard__section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.dashboard__section-heading h2 {
  margin: 8px 0 0;
  color: var(--ui-ink);
  font-family: var(--ui-font-display);
  font-size: 15px;
  line-height: 1.6;
}

.dashboard__app-count {
  padding: 6px 9px;
  color: var(--ui-muted);
  border: 1px solid color-mix(in srgb, var(--ui-muted) 32%, transparent);
  font-family: var(--ui-font-label);
  font-size: 8px;
  letter-spacing: 1px;
}

.dashboard__app-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  padding-bottom: 36px;
}

.dashboard__app-grid :deep(.ui-card) {
  display: flex;
  min-height: 228px;
  flex-direction: column;
}

.dashboard__app-content {
  display: flex;
  height: 100%;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 22px;
}

.dashboard__app-content p {
  margin: 0;
  color: var(--ui-muted);
  font-size: 20px;
  line-height: 1.35;
}

.dashboard__app-content :deep(.ui-btn) {
  min-height: 40px;
  padding: 10px 14px;
  font-size: 9px;
}

.dashboard__application-view {
  min-height: 180px;
}

@media (max-width: 900px) {
  .dashboard__app-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .dashboard {
    display: block;
  }

  .dashboard__content {
    min-height: calc(100dvh - 32px);
    padding: 18px 16px 0;
  }
}

@media (max-width: 520px) {
  .dashboard__app-grid {
    grid-template-columns: 1fr;
  }

  .dashboard__app-grid :deep(.ui-card) {
    min-height: 190px;
  }

  .dashboard__intro {
    align-items: flex-start;
    flex-direction: column;
  }

  .dashboard__header {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
