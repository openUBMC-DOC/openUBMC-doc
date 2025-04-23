<script setup lang="ts">
import { ODropdownItem, OIcon, OPopover, useMessage } from '@opensig/opendesign';
import { ClickOutside as vClickOutside, ElPopover } from 'element-plus';
import IconFeedbackShare from '~icons/app/icon-feedback-share.svg';
import { openWindow } from '@/utils/common.ts';
import { computed, ref, watch } from 'vue';
import { GITCODE_URL } from '@/config/url-config';
import { useMenuStore } from '@/stores/menu.ts';
import { storeToRefs } from 'pinia';


const menuStore = useMenuStore();
const { lastBread } = storeToRefs(menuStore);

const message = useMessage();
const props = withDefaults(defineProps<{
  type?: 'select' | 'hover' | 'click',
  visible?: boolean,
  position?: 'top' | 'top-end'
}>(), {
  position: 'top',
  type: 'click'
});

const submitFeedback = (feedbackType: 'pr' | 'issue') => {
  if (!lastBread?.value?.href) {
    return;
  }
  const selectionText = window.getSelection()?.toString();
  if (props.type === 'hover') {
    if (selectionText) {
      message.success({ content: '文本已复制到剪贴板' });
      navigator.clipboard.writeText(selectionText);
    }
  }
  if (feedbackType === 'pr') {
    openWindow(`${GITCODE_URL}docs/blob/main${lastBread.value.href}.md`);
  }
  if (feedbackType === 'issue') {
    openWindow(`${GITCODE_URL}docs/issues/create?labels=docs&title=${lastBread.value?.label || ''}&description=${lastBread.value?.label || ''}`);
  }
};

// -------------------- 虚拟触发 --------------------
const inControl = computed(() => props.type === 'select');

const currentVisible = ref(false);
watch(() => props.visible, (val) => {
  if (inControl.value) {
    currentVisible.value = val;
  }
}, {
  immediate: true,
});
const emits = defineEmits(['update:visible']);
const clickBtn = () => {
  if (!inControl.value) {
    currentVisible.value = true;
    emits('update:visible', true);
  }
};
const clickBtnOutside = () => {
  if (!inControl.value) {
    currentVisible.value = false;
    emits('update:visible', false);
  }
};
</script>

<template>
  <el-popover
    :trigger="type === 'select' ? undefined : type"
    :placement="position"
    popper-class="feedback-popover"
    width="auto"
    v-bind="{
      ...(type === 'hover' ? {} : {
        visible: currentVisible,
      })
    }"
  >
    <template #reference>
      <slot v-if="inControl"></slot>
      <div @click="clickBtn" v-click-outside="clickBtnOutside" v-else>
        <slot></slot>
      </div>
    </template>
    <OPopover position="right" :offset="18">
      <template #target>
        <ODropdownItem @click="submitFeedback('pr')">
          Pull Request反馈&nbsp;
          <OIcon>
            <IconFeedbackShare />
          </OIcon>
        </ODropdownItem>
      </template>
      <div class="popover-content">
        <span>Pull Request：</span>
        <span>用于直接提交代码更改，包括改进文档、修复错误等</span>
      </div>
    </OPopover>
    <ODropdownItem @click="submitFeedback('issue')">
      Issue反馈&nbsp;
      <OIcon>
        <IconFeedbackShare />
      </OIcon>
    </ODropdownItem>
  </el-popover>
</template>

<style lang="scss">
.feedback-popover {
  --el-popover-padding: 5px 4px;
  --el-popper-border-radius: 8px;

  .o-dropdown-item {
    justify-content: flex-start;
    padding: 7px 12px;
    @include text1;

    svg path {
      fill: currentColor;
    }
  }
}

.popover-content {
  width: 200px;

  span:first-child {
    font-weight: 500;
  }
}
</style>
