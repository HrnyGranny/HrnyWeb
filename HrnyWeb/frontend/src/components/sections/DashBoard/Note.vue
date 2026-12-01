<script setup>
import { computed, onBeforeUnmount, ref, watch } from "vue"

import Card from "@/components/ui/Card.vue"
import TextBox from "@/components/ui/TextBox.vue"
import { copyToClipboard } from "@/assets/js/copyToClipboard.js"

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
})

const emit = defineEmits(["update:modelValue"])

const note = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
})

const copyStatus = ref("")
const copyFailed = ref(false)
let copyTimer

function clearCopyTimer() {
  if (copyTimer) {
    clearTimeout(copyTimer)
    copyTimer = undefined
  }
}

watch(note, () => {
  clearCopyTimer()
  copyStatus.value = ""
  copyFailed.value = false
})

onBeforeUnmount(clearCopyTimer)

async function copyNote() {
  clearCopyTimer()

  try {
    await copyToClipboard(note.value)
    copyStatus.value = "Copied to clipboard."
    copyFailed.value = false
    copyTimer = setTimeout(() => {
      copyStatus.value = ""
      copyTimer = undefined
    }, 2000)
  } catch {
    copyStatus.value = "Could not copy. Check clipboard permissions and try again."
    copyFailed.value = true
  }
}
</script>

<template>
  <Card
    class="dashboard__notes"
    title="Quick notes"
    chip="NOTEPAD"
  >
    <div class="dashboard__note-editor">
      <TextBox
        v-model="note"
        class="dashboard__note-field"
        label="Workspace"
        placeholder="Paste or write something here..."
        multiline
        :rows="6"
        aria-label="Workspace notes"
      />

      <button
        class="dashboard__copy-button"
        type="button"
        :aria-label="copyStatus && !copyFailed ? 'Copied to clipboard' : 'Copy note'"
        :title="copyStatus && !copyFailed ? 'Copied to clipboard' : 'Copy note'"
        @click="copyNote"
      >
        <svg
          v-if="copyStatus && !copyFailed"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m4 12 5 5L20 6" />
        </svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M8 8V4h12v12h-4M4 8h12v12H4z" />
        </svg>
      </button>
    </div>

    <p
      v-if="copyFailed"
      class="dashboard__copy-status"
    >
      {{ copyStatus }}
    </p>
    <span class="dashboard__sr-only" role="status" aria-live="polite">
      {{ copyStatus }}
    </span>
  </Card>
</template>

<style scoped>
.dashboard__notes {
  max-width: none;
  margin-bottom: 42px;
}

.dashboard__notes :deep(.ui-card__body) {
  font-size: inherit;
}

.dashboard__notes :deep(.ui-field) {
  display: flex;
  max-width: none;
  width: 100%;
}

.dashboard__notes :deep(.ui-field__label) {
  color: var(--ui-muted);
}

.dashboard__note-editor {
  position: relative;
}

.dashboard__notes :deep(.ui-field__input) {
  min-height: 192px;
  padding: 16px 64px 58px 18px;
  color: var(--ui-ink);
  caret-color: var(--ui-black);
  background-color: var(--ui-white);
  background-image: linear-gradient(
    transparent 31px,
    color-mix(in srgb, var(--ui-muted) 13%, transparent) 32px
  );
  background-size: 100% 32px;
  border: 2px solid var(--ui-ink);
  box-shadow:
    0 4px rgba(0, 0, 0, 0.24) inset,
    0 -4px rgba(255, 255, 255, 0.45) inset,
    4px 0 rgba(0, 0, 0, 0.12) inset,
    -4px 0 rgba(255, 255, 255, 0.2) inset;
  font-family: var(--ui-font-body);
}

.dashboard__notes :deep(.ui-field__input:hover),
.dashboard__notes :deep(.ui-field__input:focus) {
  background-color: var(--ui-white);
}

.dashboard__notes :deep(.ui-field__input:focus-visible) {
  border-color: var(--ui-ink);
  box-shadow:
    0 4px rgba(0, 0, 0, 0.24) inset,
    0 -4px rgba(255, 255, 255, 0.45) inset,
    4px 0 rgba(0, 0, 0, 0.12) inset,
    -4px 0 rgba(255, 255, 255, 0.2) inset;
}

.dashboard__notes :deep(.ui-field__input--multiline) {
  min-height: 192px;
  resize: vertical;
  font-size: 21px;
  line-height: 32px;
}

.dashboard__copy-button {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  padding: 7px;
  color: var(--ui-white);
  background: var(--ui-primary);
  border: 2px solid var(--ui-ink);
  box-shadow:
    0 -3px var(--ui-primary-lo) inset,
    0 3px var(--ui-primary-hi) inset,
    0 3px 0 rgba(0, 0, 0, 0.25);
  cursor: pointer;
  transition: transform 120ms cubic-bezier(0, 0.8, 0.26, 0.99);
}

.dashboard__copy-button:hover {
  transform: translateY(-2px);
}

.dashboard__copy-button:active {
  transform: translateY(2px);
}

.dashboard__copy-button:focus-visible {
  outline: 3px solid var(--ui-focus);
  outline-offset: 3px;
}

.dashboard__copy-button svg {
  width: 100%;
  height: 100%;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: square;
  stroke-linejoin: miter;
  shape-rendering: crispEdges;
}

.dashboard__copy-status {
  margin: 8px 0 0;
  color: var(--ui-muted);
  font-size: 17px;
}

.dashboard__copy-status--error {
  color: #9e3326;
}

.dashboard__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 520px) {
  .dashboard__notes {
    margin-bottom: 32px;
  }
}
</style>
