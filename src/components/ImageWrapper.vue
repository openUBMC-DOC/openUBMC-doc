<template>
  <ClientOnly>
    <div class="image-zoom-wrapper">
      <div class="image-wrapper" ref="wrapperRef" @click="preview">
        <div class="zoom-wrapper">
          <OIcon><IconZoomOut></IconZoomOut></OIcon>
          <span>放大</span>
        </div>
        <slot></slot>
      </div>
    </div>
    <div class="image-zoom-modal" v-if="visible" ref="modalRef" @wheel.prevent="scroll">
      <div class="image-zoom-body" :style="{
      '--width': finalWidth,
      '--height': finalHeight,
    }">
        <div class="zoom-wrapper" @click="closePreview">
          <OIcon><IconZoomIn></IconZoomIn></OIcon>
          <span>缩小</span>
        </div>
        <img :src="src" alt="">
      </div>

    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { isClient, OIcon } from '@opensig/opendesign';
import IconZoomOut from '~icons/app/icon-zoom-out.svg';
import IconZoomIn from '~icons/app/icon-zoom-in.svg';

const wrapperRef = ref();

const src = ref(null);
const visible = ref(false);
const modalRef = ref(null);

const scale = ref(1)
const maxScale = computed(() => {
  if (isClient && width.value && height.value) {
    return Math.min(
      Number(((document.documentElement.clientWidth - 96) / width.value).toFixed(2)),
      Number(((document.documentElement.clientHeight - 120) / height.value).toFixed(2))
    )
  }
  return 3
})

const isMaxScaled = computed(() => scale.value >= maxScale.value)

const scroll = (event) => {
  if (isDragging.value) {
    return;
  }
  const delta = event.deltaY > 0 ? -1 : 1;
  scale.value = Math.min(
    Math.max(scale.value + delta * 0.1, 0.5),
    maxScale.value
  );
}

const preview = () => {
  const img = wrapperRef.value.querySelector('img');
  if (img) {
    src.value = img.src;
    visible.value = true;
    width.value = img.clientWidth;
    height.value = img.clientHeight;
  } else {
    const svg = wrapperRef.value.querySelector('svg[id^=mermaid-]');
    const svgString = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    src.value = URL.createObjectURL(blob);
    visible.value = true;
    width.value = svg.clientWidth;
    height.value = svg.clientHeight;
  }
}

const width = ref(null);
const height = ref(null);
const finalWidth = computed(() => {
  if (width.value) {
    return width.value * scale.value + 16 + 'px'
  }
  return 'auto'
})
const finalHeight = computed(() => {
  if (height.value) {
    return height.value * scale.value + 40 + 'px'
  }
  return 'auto'
})
const closePreview = () => {
  visible.value = false;
}


const isDragging = ref(false);
const dragStartX = ref(0);
const dragStartY = ref(0);
const startTranslateX = ref(0);
const startTranslateY = ref(0)
const startDrag = (event) => {
  if (!isMaxScaled.value) {
    return; // 仅最大缩放时允许拖拽
  }

  isDragging.value = true;
  dragStartX.value = event.clientX;
  dragStartY.value = event.clientY;
  startTranslateX.value = translateX.value;
  startTranslateY.value = translateY.value;

  // 绑定全局事件（防止鼠标移出元素外）
  window.addEventListener('mousemove', onDrag);
  window.addEventListener('mouseup', stopDrag);
}

</script>

<style lang="scss" scoped>
.zoom-wrapper {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  cursor: pointer;
  @include hover {
    color: var(--o-color-ubmc-hover);
  }
  .o-icon {
    font-size: 24px;
  }
}
.image-zoom-wrapper {

  .zoom-btn {
    cursor: pointer;
    display: flex;
    justify-content: flex-end;
    color: var(--o-color-info2);
  }

  .image-wrapper {
    overflow: hidden;
    padding-top: 16px;
    display: flex;
    flex-direction: column;
  }
}

.image-zoom-modal {
  &::before {
    content: '';
    background-color: var(--o-color-mask1);
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    top: 0;
    pointer-events: auto;
  }
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 200;
  .image-zoom-body {
    display: flex;
    flex-direction: column;
    padding: 8px;
    pointer-events: auto;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateX(-50%) translateY(-50%);
    z-index: 201;
    background-color: var(--o-color-fill2);
    width: min(var(--width), calc(100vw - 80px));
    height: min(var(--height), calc(100vh - 104px));
    img {
      width: calc(100% - 16px);
      height: calc(100% - 40px);
      &.draggable {
        cursor: grab;
      }
    }
  }

}
</style>