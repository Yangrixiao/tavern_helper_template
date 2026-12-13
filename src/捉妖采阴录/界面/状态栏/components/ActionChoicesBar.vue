<template>
  <div class="choices-wrap">
    <div class="choices-header" @click="panelCollapsed = !panelCollapsed">
      <div class="choices-title">
        <i class="fa-solid fa-compass"></i>
        <span>当下抉择</span>
        <span class="sub-hint">可多选填入发送框，修改后再发</span>
      </div>
      <div class="choices-head-right">
        <span v-if="selectedTexts.length > 0" class="sel-pill">
          已选 {{ selectedTexts.length }}
        </span>
        <button
          type="button"
          class="mini-toggle"
          @click.stop="panelCollapsed = !panelCollapsed"
        >
          <i :class="panelCollapsed ? 'fa-solid fa-chevron-down' : 'fa-solid fa-chevron-up'"></i>
        </button>
      </div>
    </div>

    <div v-if="!panelCollapsed" class="choices-body">
      <!-- 动态剧情选项 -->
      <div v-if="dynamicChoices.length > 0" class="choice-list">
        <button
          v-for="(item, idx) in dynamicChoices"
          :key="`dyn-${idx}-${item}`"
          type="button"
          class="choice-card"
          :class="{ selected: getOrder(item) > 0 }"
          @click="toggleChoice(item)"
        >
          <span class="choice-index">
            <template v-if="getOrder(item) > 0">{{ getOrder(item) }}</template>
            <template v-else>{{ idx + 1 }}</template>
          </span>
          <span class="choice-text">{{ item }}</span>
          <i
            class="choice-check"
            :class="getOrder(item) > 0 ? 'fa-solid fa-square-check' : 'fa-regular fa-square'"
          ></i>
        </button>
      </div>
      <div v-else class="empty-choices">
        本回合暂无动态行动选项，可勾选下方快捷招式或直接输入。
      </div>

      <!-- 常驻快捷招式胶囊 -->
      <div class="quick-block">
        <div class="quick-label">
          <i class="fa-solid fa-wand-magic-sparkles"></i>
          <span>快捷招式（可与上方混搭多选）</span>
        </div>
        <div class="quick-grid">
          <button
            v-for="q in QUICK_MOVES"
            :key="q.label"
            type="button"
            class="quick-chip"
            :class="{ selected: getOrder(q.text) > 0 }"
            :title="q.text"
            @click="toggleChoice(q.text)"
          >
            <span v-if="getOrder(q.text) > 0" class="quick-order">{{ getOrder(q.text) }}</span>
            <i v-else :class="q.icon" class="quick-icon"></i>
            <span>{{ q.label }}</span>
          </button>
        </div>
      </div>

      <!-- 操作条 -->
      <div class="action-footer">
        <div class="footer-status">
          <template v-if="feedbackMsg">
            <span class="feedback-ok">{{ feedbackMsg }}</span>
          </template>
          <template v-else-if="selectedTexts.length > 0">
            已勾选 <strong>{{ selectedTexts.length }}</strong> 项，将按序号顺序写入发送框
          </template>
          <template v-else>
            点选任意玉牌或快捷招式组合你的行动
          </template>
        </div>

        <div class="footer-btns">
          <button
            type="button"
            class="act-btn ghost"
            :disabled="selectedTexts.length === 0"
            @click="clearSelection"
          >
            清空
          </button>
          <button
            type="button"
            class="act-btn secondary"
            :disabled="selectedTexts.length === 0"
            @click="applyToInput('append')"
          >
            <i class="fa-solid fa-plus"></i>
            追加末尾
          </button>
          <button
            type="button"
            class="act-btn primary"
            :disabled="selectedTexts.length === 0"
            @click="applyToInput('replace')"
          >
            <i class="fa-solid fa-pen-to-square"></i>
            填入发送框
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from '../store';

interface QuickMove {
  label: string;
  icon: string;
  text: string;
}

const QUICK_MOVES: QuickMove[] = [
  {
    label: '望气鉴阴',
    icon: 'fa-solid fa-eye',
    text: '暗运望气鉴阴眼，细细打量眼前女子的阴气成色与三穴未破潜质。',
  },
  {
    label: '前戏边缘',
    icon: 'fa-solid fa-hand-sparkles',
    text: '不急着插入，先亲吻抚摸揉捏敏感处，并展开口交、手交、胸交、臀交或足交等边缘戏弄蓄欲。',
  },
  {
    label: '温存慢入',
    icon: 'fa-solid fa-heart',
    text: '俯身贴近，一边深吻红唇锁骨、双手揉捏丰乳与敏感带，一边沉稳缓缓地一寸寸顶入。',
  },
  {
    label: '召唤双插',
    icon: 'fa-solid fa-bolt',
    text: '暗运第二肉茎邪术召唤第二根肉茎，双根齐发同时贯通开发。',
  },
  {
    label: '收回第二根',
    icon: 'fa-solid fa-rotate-left',
    text: '心念一动收回第二肉茎，不留痕迹。',
  },
  {
    label: '榨干斩杀',
    icon: 'fa-solid fa-skull',
    text: '榨干她全部妖阴与首破倍率后毫不留情斩杀取首，准备换赏或取丹。',
  },
  {
    label: '惩戒放归',
    icon: 'fa-solid fa-gavel',
    text: '拍打调教立威并榨取买命阴气与财物情报，立下规矩后暂且放归作外围眼线。',
  },
  {
    label: '种印收鼎',
    icon: 'fa-solid fa-stamp',
    text: '趁高潮瞬间种下玄阴奴印，将其收编为玄阴捉妖馆贴身炉鼎。',
  },
];

const store = useDataStore();

const panelCollapsed = useLocalStorage<boolean>('zhuoyao_caiyin:choices_collapsed', false);
const selectedTexts = ref<string[]>([]);
const feedbackMsg = ref<string>('');
let feedbackTimer: ReturnType<typeof setTimeout> | null = null;

const dynamicChoices = computed(() => store.data.世界.行动选项 || []);

watch(dynamicChoices, newList => {
  const quickSet = new Set(QUICK_MOVES.map(q => q.text));
  const dynamicSet = new Set(newList);
  selectedTexts.value = selectedTexts.value.filter(t => dynamicSet.has(t) || quickSet.has(t));
});

function getOrder(text: string): number {
  const idx = selectedTexts.value.indexOf(text);
  return idx >= 0 ? idx + 1 : 0;
}

function toggleChoice(text: string): void {
  const idx = selectedTexts.value.indexOf(text);
  if (idx >= 0) {
    selectedTexts.value.splice(idx, 1);
  } else {
    selectedTexts.value.push(text);
  }
}

function clearSelection(): void {
  selectedTexts.value = [];
}

function showFeedback(msg: string): void {
  feedbackMsg.value = msg;
  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
  }
  feedbackTimer = setTimeout(() => {
    feedbackMsg.value = '';
  }, 2400);
}

function buildCombinedText(): string {
  return selectedTexts.value
    .map(t => t.trim())
    .filter(Boolean)
    .join('\n');
}

function writeToTavernTextarea(mode: 'replace' | 'append', content: string): boolean {
  try {
    const parentDoc = window.parent?.document;
    const textarea = parentDoc?.querySelector<HTMLTextAreaElement>('#send_textarea');
    if (!textarea) {
      return false;
    }

    const existing = textarea.value.trim();
    const nextValue =
      mode === 'append' && existing.length > 0 ? `${textarea.value.trimEnd()}\n${content}` : content;

    const parentProto = (window.parent as Window & typeof globalThis)?.HTMLTextAreaElement
      ?.prototype;
    const nativeSetter = parentProto
      ? Object.getOwnPropertyDescriptor(parentProto, 'value')?.set
      : undefined;

    if (nativeSetter) {
      nativeSetter.call(textarea, nextValue);
    } else {
      textarea.value = nextValue;
    }

    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
    textarea.focus();
    textarea.setSelectionRange(nextValue.length, nextValue.length);
    return true;
  } catch {
    return false;
  }
}

async function applyToInput(mode: 'replace' | 'append'): Promise<void> {
  const content = buildCombinedText();
  if (!content) return;

  const ok = writeToTavernTextarea(mode, content);
  if (ok) {
    const msg =
      mode === 'append'
        ? `已追加 ${selectedTexts.value.length} 项到发送框，可修改后发送`
        : `已填入 ${selectedTexts.value.length} 项到发送框，可修改后发送`;
    showFeedback(msg);
    if (typeof toastr !== 'undefined' && typeof toastr.success === 'function') {
      toastr.success(msg);
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(content);
    showFeedback('未检测到酒馆输入框，已复制到剪贴板');
    if (typeof toastr !== 'undefined' && typeof toastr.info === 'function') {
      toastr.info('未检测到酒馆输入框，已复制到剪贴板');
    }
  } catch {
    showFeedback('写入发送框失败，请确认处于酒馆页面内');
  }
}
</script>

<style scoped>
.choices-wrap {
  border-top: 1px solid var(--c-border-strong);
  background: linear-gradient(180deg, rgba(28, 20, 24, 0.96) 0%, rgba(18, 13, 16, 0.98) 100%);
}

.choices-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 14px;
  background: rgba(15, 11, 13, 0.55);
  border-bottom: 1px solid var(--c-border);
  cursor: pointer;
  user-select: none;
}

.choices-title {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--c-primary);
  font-weight: 700;
  font-size: 12.5px;
  letter-spacing: 0.8px;
  flex-wrap: wrap;
}

.choices-title i {
  color: var(--c-accent-bright);
  font-size: 12px;
}

.sub-hint {
  font-size: 11px;
  font-weight: 400;
  color: var(--c-text-muted);
  letter-spacing: 0;
}

.choices-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sel-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 999px;
  color: #ffe3e6;
  background: var(--c-accent-soft);
  border: 1px solid var(--c-accent-border);
}

.mini-toggle {
  border: 1px solid var(--c-border);
  background: transparent;
  color: var(--c-primary);
  width: 24px;
  height: 22px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 11px;
}

.choices-body {
  padding: 10px 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.choice-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 7px;
}

.choice-card {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--c-border);
  background: var(--c-bg-elevated);
  color: var(--c-text-primary);
  font-size: 12px;
  line-height: 1.45;
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease, transform 0.12s ease;
}

.choice-card:hover {
  background: var(--c-bg-hover);
  border-color: var(--c-border-strong);
}

.choice-card.selected {
  background: var(--c-accent-soft);
  border-color: var(--c-accent-border);
  box-shadow: inset 0 0 0 1px rgba(201, 56, 68, 0.25);
}

.choice-index {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid var(--c-border-strong);
  color: var(--c-primary);
  font-size: 10.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.choice-card.selected .choice-index {
  background: var(--c-accent);
  border-color: var(--c-accent);
  color: #fff3f4;
}

.choice-text {
  flex: 1;
  min-width: 0;
}

.choice-check {
  color: var(--c-text-muted);
  font-size: 12.5px;
  margin-top: 2px;
  flex-shrink: 0;
}

.choice-card.selected .choice-check {
  color: var(--c-accent-bright);
}

.empty-choices {
  text-align: center;
  padding: 10px;
  color: var(--c-text-muted);
  font-size: 12px;
  border: 1px dashed var(--c-border);
  border-radius: 6px;
}

.quick-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 8px;
  border-top: 1px dashed rgba(212, 162, 89, 0.2);
}

.quick-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--c-text-muted);
}

.quick-label i {
  color: var(--c-primary);
  font-size: 11px;
}

.quick-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.quick-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid var(--c-border);
  background: rgba(255, 255, 255, 0.03);
  color: var(--c-text-secondary);
  font-size: 11.5px;
  cursor: pointer;
  transition: all 0.16s ease;
}

.quick-chip:hover {
  border-color: var(--c-border-strong);
  color: var(--c-text-primary);
  background: var(--c-primary-soft);
}

.quick-chip.selected {
  background: var(--c-accent-soft);
  border-color: var(--c-accent-border);
  color: #ffe3e6;
  font-weight: 600;
}

.quick-icon {
  color: var(--c-primary);
  font-size: 10.5px;
}

.quick-order {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--c-accent);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.action-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(212, 162, 89, 0.18);
}

.footer-status {
  font-size: 11.5px;
  color: var(--c-text-muted);
}

.footer-status strong {
  color: var(--c-primary);
}

.feedback-ok {
  color: var(--c-success);
  font-weight: 600;
}

.footer-btns {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-left: auto;
}

.act-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.act-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.act-btn.ghost {
  border: 1px solid var(--c-border);
  background: transparent;
  color: var(--c-text-muted);
}

.act-btn.ghost:not(:disabled):hover {
  color: var(--c-text-primary);
  border-color: var(--c-border-strong);
}

.act-btn.secondary {
  border: 1px solid var(--c-border-strong);
  background: var(--c-primary-soft);
  color: var(--c-primary);
}

.act-btn.secondary:not(:disabled):hover {
  background: var(--c-primary-hover);
}

.act-btn.primary {
  border: 1px solid var(--c-accent);
  background: linear-gradient(135deg, var(--c-accent), #a62632);
  color: #fff4f5;
  box-shadow: 0 2px 10px rgba(201, 56, 68, 0.32);
}

.act-btn.primary:not(:disabled):hover {
  filter: brightness(1.1);
}

@media (max-width: 520px) {
  .choices-header {
    padding: 8px 10px;
  }
  .choices-body {
    padding: 9px 10px 10px;
  }
  .choice-list {
    grid-template-columns: 1fr;
  }
}
</style>
