<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, watch } from 'vue';
import { Content, inBrowser, useData, useRoute } from 'vitepress';
import { ODivider, OIcon, OLink, useMessage, vLoading } from '@opensig/opendesign';
import DocBreadCrumb from '@/components/doc/DocBreadCrumb.vue';
import DocMenu from '@/components/doc/DocMenu.vue';
import DocSearch from '@/components/doc/DocSearch.vue';
import { useScreen } from '@/composables/useScreen';
import DocAnchor from '@/components/doc/DocAnchor.vue';
import DocFooter from '@/components/doc/DocFooter.vue';
import { storeToRefs } from 'pinia';
import { useCommonStore, useSearchingStore } from '@/stores/common.ts';
import SearchResult from '@/components/search/SearchResult.vue';
import { useMenuStore } from '@/stores/menu.ts';
import useSelect from '@/composables/useSelect.ts';
import DocFeedback from '@/components/doc/DocFeedback.vue';
import LayoutFooter from '@/layouts/LayoutNewFooter.vue';
import FloatingButton from '@/components/FloatingButton.vue';
import showMsg from '@/utils/showMsg.ts';
import SubHeader from '@/components/header/SubHeader.vue';
import DocTools from '@/components/doc/DocTools.vue';
import { openWindow, scrollToTop } from '@/utils/common.ts';
import IconOutlink from '~icons/app/icon-outlink.svg';
import { GITCODE_URL } from '@/config/url-config';
const commonStore = useCommonStore();

const { lePad, isPhone } = useScreen();
const { frontmatter, page } = useData();
// -------------------- 监听copy按钮的点击事件 --------------------
const message = useMessage();

const popMessage = () => {
  const text = '复制成功';
  if (isPhone.value) {
    showMsg(text);
  } else {
    message.success({ content: text });
  }
};

// -------------------- 菜单配置 --------------------
const menuStore = useMenuStore();
const { lastBread } = storeToRefs(menuStore);
const computedTitle = computed(() => frontmatter.value.title || lastBread?.value?.label || '');
// -------------------- 屏幕小于1200px后，切换是否折叠--------------------
const isSidebarHidden = ref(true);
const switchMenu = () => {
  isSidebarHidden.value = !isSidebarHidden.value;
};


// -------------------- 搜索 --------------------
const searchingStore = useSearchingStore();
const { isSearching, isLoading } = storeToRefs(searchingStore);

// -------------------- 选择文本 --------------------
const { visible, x, y } = useSelect('.markdown-content');
// -------------------- 页面切换或hash切换 --------------------
const hashChanged = () => {
  const hash = window.location.hash;
  if (hash && inBrowser) {
    const ele = document.querySelector(decodeURIComponent(hash));
    if (ele) {
      ele.scrollIntoView({ behavior: 'smooth' });
    } else {
      scrollToTop(0, false);
    }
  } else {
    scrollToTop(0, false);
  }
};

const route = useRoute();
watch(() => route.path, () => {
  hashChanged();
});

const loaded = ref(false);

onMounted(() => {
  loaded.value = true;
  window.addEventListener('hashchange', hashChanged);
});

onUnmounted(() => {
  window.removeEventListener('hashchange', hashChanged);
});

const { showMobileNav } = storeToRefs(commonStore);

</script>

<template>
  <div class="layout-doc-header" v-if="isPhone">
    <SubHeader :title="computedTitle" @toggle-menu="switchMenu" :open="!isSidebarHidden"></SubHeader>
  </div>
  <div class="layout-doc">
    <ClientOnly>
      <div class="layout-doc-aside" :class="[lePad && isSidebarHidden ? 'is-closed' : '']" v-if="!showMobileNav">
        <DocSearch />
        <DocMenu @switchVisible="isSidebarHidden = true" />
        <div class="menu-opener" @click="switchMenu">
          <div class="opener-thumb"></div>
        </div>
      </div>
      <div class="aside-mask" @click="switchMenu" v-if="!showMobileNav"></div>
    </ClientOnly>
    <div :class="['layout-doc-content', isSearching && 'is-searching']">
      <ClientOnly>
        <DocAnchor v-if="!isSearching && !showMobileNav" />
      </ClientOnly>
      <div class="breadcrumb">
        <DocBreadCrumb />
      </div>
      <div class="markdown-content-wrapper" v-loading="isLoading">
        <div class="markdown-content">
          <template v-if="!isSearching">
            <div class="doc-header">
              <div class="doc-header-left">
                <div class="doc-title">{{ computedTitle }}</div>
                <div class="doc-desc">
                  <div class="doc-update-date" v-if="frontmatter.date">更新时间：{{ frontmatter.date }}</div>
                  <ODivider direction="v" />
                  <OLink color="primary" class="doc-gitcode" :href="`${GITCODE_URL}docs/blob/main/docs/${page.filePath}`" target="_blank" rel="noopener noreferrer">
                    <span>在Gitcode上查看源码</span>
                    <OIcon><IconOutlink></IconOutlink></OIcon>
                  </OLink>
                </div>
              </div>
              <div class="doc-header-right">
                <ClientOnly>
                  <DocTools :title="computedTitle"></DocTools>
                </ClientOnly>
              </div>
            </div>
            <Content class="markdown-body docs-content"></Content>
          </template>
          <template v-else>
            <SearchResult />
          </template>
        </div>
        <DocFooter v-if="!isSearching" />
      </div>
      <LayoutFooter></LayoutFooter>
    </div>
    <ClientOnly>
      <DocFeedback type="select" v-model:visible="visible">
        <div
          :style="{
          '--x': x + 'px',
          '--y': y + 'px',
        }"
          class="select-feedback-placeholder"
        />
      </DocFeedback>
      <FloatingButton :last-bread="lastBread" />
    </ClientOnly>
  </div>
</template>

<style lang="scss">
.figure-preview {
  width: 0;
  height: 0;
  overflow: hidden;
  position: fixed;
  left: 0;
  top: 0;
}

.o-figure-preview-layer {
  .o-figure-preview-img {
    img {
      background-color: #fff;
      height: 80vh;
      max-height: 80vh;
      max-width: 80vw;
    }
  }
}
</style>

<style scoped lang="scss">
.layout-doc {
  display: flex;
  padding-top: var(--layout-doc-padding-top);
  --padding-x: 72px;

  .aside-mask {
    background-color: var(--o-color-mask1);
    bottom: 0;
    content: '';
    left: 0;
    opacity: 0;
    pointer-events: none;
    position: fixed;
    right: 0;
    top: 0;
    transition: var(--all-transition);
    z-index: 34;
    @include respond-to('<=pad') {
      opacity: 1;
      pointer-events: auto;
    }
  }

  .layout-doc-aside {
    width: var(--layout-doc-menu-width);
    position: fixed;
    top: calc(var(--layout-header-height) + var(--layout-doc-padding-top));
    z-index: 35;
    bottom: 0;

    &.is-closed {
      transform: translate(-100%);

      .menu-opener {
        border-radius: 0 var(--o-radius-s) var(--o-radius-s) 0;
        box-shadow: var(--o-shadow-2);
      }

      & + .aside-mask {
        opacity: 0;
        pointer-events: none;
      }
    }

    @include respond-to('<=pad') {
      top: var(--layout-header-height);
      background-color: var(--o-color-fill2);
      padding-left: 24px;
      padding-right: 24px;
      padding-top: 24px;
      left: 0;
    }
    @include respond-to('phone') {
      top: calc(var(--layout-header-height) + var(--layout-doc-header-height));
      padding-top: 8px;
      .doc-search {
        margin-bottom: 8px;
      }
    }

    &.is-closed + .aside-mask {
      opacity: 0;
    }

    &:not(.is-closed) .menu-opener {
      --padding-h: 28px;
      --padding-l: 6px;
      --padding-r: 6px;
      background-color: #fff0;
      background-image: url(@/assets/category/doc/menu-switch-bar.png);
      background-position: 50%;
      background-repeat: no-repeat;
      background-size: contain;

      .opener-thumb {
        background-color: var(--o-color-ubmc);
      }
    }

    .menu-opener {
      --thumb-height: 32px;
      --thumb-width: 3px;
      --padding-h: 16px;
      --padding-l: 6px;
      --padding-r: 6px;
      --height: calc(var(--padding-h) * 2 + var(--thumb-height));
      background-color: rgba(var(--o-mixedgray-1), 1);
      cursor: pointer;
      font-size: 24px;
      padding: var(--padding-h);
      padding-left: var(--padding-l);
      padding-right: var(--padding-r);
      position: absolute;
      right: 0;
      top: 50%;
      transform: translate(100%, -50%);
      transition: background-image 0.2s linear,
      border-radius 0.5s linear;
      z-index: 5;
      @include respond-to('>pad') {
        display: none;
      }
      @include respond-to('phone') {
        display: none;
      }

      .opener-thumb {
        background-color: var(--o-color-ubmc);
        border-radius: 100px;
        height: var(--thumb-height);
        width: var(--thumb-width);
      }
    }
  }

  .layout-doc-content {
    width: var(--grid-full-width);
    padding-left: calc(var(--layout-doc-menu-width) + var(--grid-column-gutter));
    padding-right: calc(var(--layout-doc-anchor-width) + var(--grid-column-gutter));

    @include respond-to('<=laptop') {
      padding-left: calc(var(--layout-doc-menu-width) + var(--grid-column-gutter));
      padding-right: 0;
    }
    @include respond-to('<=pad') {
      padding-left: 0;
    }

    .docs-content {
      padding-top: var(--o-gap-6);
    }

    .markdown-content-wrapper {
      border-radius: 8px;
      background-color: var(--o-color-fill2);
      position: relative;
      min-height: calc(100vh - var(--layout-header-height) - var(--layout-footer-height) - 130px);

      .markdown-content {
        background-image: url('@/assets/images/doc-bg.png');
        padding: 40px var(--padding-x) 32px;
        background-position: top 0 right 50%;
        background-repeat: no-repeat;
        background-size: 100% auto;
        border-radius: 4px;
        @include respond-to('pad_h') {
          padding-top: 16px;
          padding-bottom: 16px;
        }
        @include respond-to('pad_v') {
          padding-top: 12px;
          padding-bottom: 12px;
        }
        @include respond-to('phone') {
          padding: var(--padding-x);
        }
      }

      .download-doc {
        //background-image: none;
        .doc-header-right {
          display: none;
        }

        :deep(code) {
          white-space: break-spaces;
        }
      }

      .doc-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--o-color-info1);

        .doc-title {
          @include h2;
          font-weight: bold;
        }

        .doc-desc {
          margin-top: var(--o-gap-2);
          display: flex;
          align-items: center;
          gap: 4px;
          @include tip1;

          .doc-update-date {
            color: var(--o-color-info2);
          }
          .doc-gitcode {
            cursor: pointer;

          }
          :deep(.o-link) {
            .o-link-label {
              display: flex;
              align-items: center;
              gap: 4px;
            }
            .o-icon {
              font-size: 16px;
            }
          }
        }

        .doc-header-right {
          @include respond-to('phone') {
            display: none;
          }
        }
      }

      .doc-content {
        margin-top: var(--o-gap-8);
      }
    }
  }

  .doc-anchor {
    width: var(--layout-doc-anchor-width);
    height: calc(var(--layout-content-min-height) - var(--layout-doc-anchor-top) - var(--layout-header-height));
    z-index: 5;
    border-radius: var(--o-radius-m);
  }

  .select-feedback-placeholder {
    position: absolute;
    left: var(--x);
    top: var(--y);
  }

  @include respond-to('laptop') {
    --padding-x: 56px;
  }
  @include respond-to('pad_h') {
    --padding-x: 40px;
  }
  @include respond-to('pad_v') {
    --padding-x: 32px;
  }
  @include respond-to('phone') {
    --padding-x: 12px;
  }
}
</style>

<style lang="scss">

@include in-dark {
  .layout-doc {
    .layout-doc-aside:not(.is-closed) .menu-opener {
      filter: invert(100%);

      .opener-thumb {
        filter: invert(100%);
      }
    }

    .layout-doc-content .markdown-content-wrapper .markdown-content {
      background-image: url('@/assets/images/doc-bg_dark.svg');
    }
  }
}
</style>