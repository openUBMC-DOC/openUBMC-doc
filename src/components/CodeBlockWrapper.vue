<script setup lang="ts">
import { ref } from 'vue';
import { OIcon, useMessage } from '@opensig/opendesign';
import IconCopy from '~icons/app/icon-copy.svg'
const domRef = ref();
const message = useMessage();
const copy = () => {
  navigator.clipboard.writeText(domRef.value?.innerText);
  message.success({ content: '复制成功' });
}

</script>

<template>
<div class="code-block-wrapper">
  <div class="copy-btn">
    <OIcon @click="copy">
      <IconCopy></IconCopy>
    </OIcon>
  </div>
  <div ref="domRef">
    <slot></slot>
  </div>
</div>
</template>

<style scoped lang="scss">
.code-block-wrapper {
  margin-top: var(--o-gap-5);
  padding-top: var(--o-gap-3);
  background-color: var(--o-color-fill3);
  border-radius: 4px;
  .copy-btn {
    display: flex;
    justify-content: flex-end;
    padding-right: var(--o-gap-4);
    height: 20px;
    .o-icon {
      font-size: 20px;
      display: none;
      cursor: pointer;
      @include hover {
        color: var(--o-color-ubmc-hover)
      }
      @include respond-to('<=pad_v') {
        display: block;
      }
    }
  }
  &:hover {
    .o-icon {
      display: block;
    }
  }
}
:deep(.code-block-wrapper) {
  code {
    padding-top: 0;
  }
}
</style>