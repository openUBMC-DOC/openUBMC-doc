<script lang="ts" setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vitepress/client';

import { useLocale } from '@/composables/useLocale';

import { type DialogActionT, OButton, ODialog, OSwitch, isBoolean } from '@opensig/opendesign';

import { useScreen } from '@/composables/useScreen';

import { getCustomCookie, setCustomCookie, removeCustomCookie } from '@/utils/cookie-notice';
import { useCookieStore } from '@/stores/common';

import IconClose from '~icons/app/icon-close.svg';
import { openWindow } from '@/utils/common.ts';

const { leLaptop, lePadV } = useScreen();

const { t } = useLocale();

const cookieStore = useCookieStore();

const route = useRoute();

// cookie的key
const COOKIE_KEY = 'agreed-cookiepolicy';

// 是否允许分析cookie
const analysisAllowed = ref(false);

// -------------------- cookie状态 --------------------
const COOKIE_AGREED_STATUS = {
  NOT_SIGNED: '0', // 未签署
  ALL_AGREED: '1', // 同意所有cookie
  NECCESSARY_AGREED: '2', // 仅同意必要cookie
};

// 获取cookie状态
const getUserCookieStatus = () => {
  const cookieVal = getCustomCookie(COOKIE_KEY) ?? COOKIE_AGREED_STATUS.NOT_SIGNED;

  const cookieStatusVal = cookieVal[0];

  if (cookieStatusVal === COOKIE_AGREED_STATUS.ALL_AGREED) {
    return COOKIE_AGREED_STATUS.ALL_AGREED;
  } else if (cookieStatusVal === COOKIE_AGREED_STATUS.NECCESSARY_AGREED) {
    return COOKIE_AGREED_STATUS.NECCESSARY_AGREED;
  } else {
    return COOKIE_AGREED_STATUS.NOT_SIGNED;
  }
};

// 是否未签署
const isNotSigned = () => {
  return getUserCookieStatus() === COOKIE_AGREED_STATUS.NOT_SIGNED;
};

// 是否全部同意
const isAllAgreed = () => {
  return getUserCookieStatus() === COOKIE_AGREED_STATUS.ALL_AGREED;
};

// -------------------- 展示底部提示 --------------------
// 显示/隐藏cookie提示
const toggleNoticeVisible = (val: boolean) => {
  if (isBoolean(val)) {
    cookieStore.isNoticeVisible = val;
  } else {
    cookieStore.isNoticeVisible = !cookieStore.isNoticeVisible;
  }
};

// -------------------- 同意/拒绝cookie --------------------
// 用户同意所有cookie
const acceptAll = () => {
  cookieStore.$patch({
    status: COOKIE_AGREED_STATUS.ALL_AGREED,
  });
  removeCustomCookie(COOKIE_KEY);
  setCustomCookie(COOKIE_KEY, `${COOKIE_AGREED_STATUS.ALL_AGREED}`, 180);
  toggleNoticeVisible(false);
};

// 用户拒绝所有cookie，即仅同意必要cookie
const rejectAll = () => {
  cookieStore.$patch({
    status: COOKIE_AGREED_STATUS.NECCESSARY_AGREED,
  });
  removeCustomCookie(COOKIE_KEY);
  setCustomCookie(COOKIE_KEY, `${COOKIE_AGREED_STATUS.NECCESSARY_AGREED}`, 180);
  toggleNoticeVisible(false);
};

// -------------------- 展示弹出框 --------------------
const isDlgVisible = ref(false);

// 显示/隐藏弹出框
const toggleDlgVisible = (val: boolean) => {
  if (isBoolean(val)) {
    isDlgVisible.value = val;
  } else {
    isDlgVisible.value = !isDlgVisible.value;
  }
};

// 弹出框设置
const dlgActions: Array<DialogActionT> = [
  {
    id: 'save',
    color: 'primary',
    label: t('cookie.saveSetting'),
    variant: 'outline',
    size: 'large',
    round: 'pill',
    onClick: () => {
      if (analysisAllowed.value) {
        acceptAll();
      } else {
        rejectAll();
      }

      toggleDlgVisible(false);
    },
  },
  {
    id: 'allowAll',
    color: 'primary',
    label: t('cookie.allowAll'),
    variant: 'outline',
    size: 'large',
    round: 'pill',
    onClick: () => {
      analysisAllowed.value = true;
      acceptAll();
      toggleDlgVisible(false);
    },
  },
];

// 弹窗框关闭
const onDlgChange = () => {
  // 关闭时
  if (!isAllAgreed()) {
    setTimeout(() => {
      analysisAllowed.value = false;
    }, 800);
  }
};

// --------------------初次加载 & 路由变化 --------------------
watch(
  () => route.path,
  () => {
    // 解决根路由加载时多上报的问题
    if (route.path === '/' && route.path !== window?.location?.pathname) {
      return;
    }

    if (isNotSigned()) {
      toggleNoticeVisible(true);
    }

    if (isAllAgreed()) {
      if (!analysisAllowed.value) {
        cookieStore.$patch({ status: COOKIE_AGREED_STATUS.ALL_AGREED });
        analysisAllowed.value = true;
      }
    }
  },
  {
    immediate: true,
  }
);
</script>

<template>
  <div class="cookie-notice" v-if="cookieStore.isNoticeVisible">
    <div class="cookie-notice-wrapper">
      <div class="cookie-notice-content">
        <div class="cookie-notice-left">
          <div class="title">{{ t('cookie.title', { communityName: t('common.communityName') }) }}</div>
          <p class="cookie-desc">
            {{ t('cookie.desc') }}
            <a @click="openWindow('/cookies')">{{ t('cookie.link') }}</a>
          </p>
        </div>
        <div class="cookie-notice-right">
          <OButton color="primary" @click="acceptAll" round="pill">
            {{ t('cookie.acceptAll') }}
          </OButton>
          <OButton color="primary" @click="rejectAll" round="pill">
            {{ t('cookie.rejectAll') }}
          </OButton>
          <OButton color="primary" @click="toggleDlgVisible(true)" round="pill">
            {{ t('cookie.manage') }}
          </OButton>
        </div>
      </div>
      <IconClose class="cookie-notice-close" @click="toggleNoticeVisible(false)" />
      <ODialog
        v-model:visible="isDlgVisible"
        :size="leLaptop ? 'medium' : 'large'"
        :phone-half-full="lePadV"
        class="cookie-dlg"
        :actions="dlgActions"
        @change="onDlgChange"
      >
        <template #header>
          <span class="cookie-dlg-title">{{ t('cookie.manage') }}</span>
        </template>
        <div class="cookie-dlg-content">
          <div class="content-item">
            <div class="item-header">
              <span class="item-title">{{ t('cookie.necessaryCookie') }}</span>
              <span class="item-extra">{{ t('cookie.necessaryCookieTip') }}</span>
            </div>
            <div class="item-detail">
              {{ t('cookie.necessaryCookieDetail') }}
            </div>
          </div>
          <div class="content-item">
            <div class="item-header">
              <span class="item-title">{{ t('cookie.analyticalCookie') }}</span>
              <span class="item-extra">
                <OSwitch v-model="analysisAllowed"></OSwitch>
              </span>
            </div>
            <div class="item-detail">
              {{ t('cookie.analyticalCookieDetail') }}
            </div>
          </div>
        </div>
      </ODialog>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import "@/assets/style/grid.scss";
.cookie-notice {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: rgba(var(--o-mixedgray-1), 0.9);
  box-shadow: var(--o-shadow-1);
  padding: 0 var(--layout-doc-menu-offset-left);
  display: flex;
  justify-content: center;

  .cookie-notice-wrapper {
    width: var(--grid-layout-width);
    padding: 8px 40px;
    position: relative;
  }
}

.cookie-notice-content {
  display: flex;
  justify-content: space-between;
  backdrop-filter: blur(5px);


  @include respond-to('<=pad_v') {
    padding-bottom: 16px;
    flex-direction: column;
    align-items: center;
  }
}

.content-wrapper {
  position: relative;
  padding-top: 16px;
  padding-bottom: 16px;
}

.cookie-notice-left {
  margin-right: 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  .title {
    @include tip1;
    font-weight: 500;
    flex-shrink: 0;
    margin-right: 16px;
    color: var(--o-color-info1);
  }

  @include respond-to('<=pad_v') {
    margin: 0;
    flex-direction: column;
    align-items: center;
    .title {
      margin-right: 0;
      margin-bottom: 8px;
    }
  }

  .cookie-title {
    @include text1;
    color: var(--o-color-info1);
    font-weight: 500;
    @include respond-to('<=pad_v') {
      font-size: 16px;
      line-height: 24px;
      text-align: center;
    }
  }

  .cookie-desc {
    @include tip2;
    color: var(--o-color-info2);
  }
}

.cookie-notice-right {
  display: flex;
  align-items: center;
  .o-btn {
    @include respond-to('<=pad_v') {
      width: 100%;
    }
  }

  .o-btn + .o-btn {
    margin-left: 24px;

    @include respond-to('<=pad_v') {
      margin-left: 0;
      margin-top: 12px;
    }
  }

  @include respond-to('<=pad_v') {
    width: 100%;
    margin-top: 16px;
    align-items: center;
    justify-content: center;
    gap: 24px;
    .o-btn {
      max-width: 110px;
    }
    .o-btn + .o-btn {
      margin-top: 0;
    }
  }
}

.cookie-notice-close {
  position: absolute;
  top: 4px;
  right: 12px;
  @include x-svg-hover;
  cursor: pointer;
  color: var(--o-color-info1);
  transform-origin: center;
  @include hover {
    color: var(--o-color-primary2);
  }

  &.active {
    color: var(--o-color-primary3);
  }
}

.cookie-dlg {
  .cookie-dlg-title {
    color: var(--o-color-info1);
  }
  .cookie-dlg-content {
    .content-item + .content-item {
      margin-top: 24px;
    }

    .content-item {
      .item-header {
        display: flex;
        align-items: center;
        .item-title {
          @include h4;
          color: var(--o-color-info1);
          font-weight: 500;
        }

        .item-extra {
          display: flex;
          align-items: center;
          @include tip1;
          color: var(--o-color-info3);
          margin-left: 24px;
        }
      }

      .item-detail {
        @include text1;
        color: var(--o-color-info2);
        margin-top: 12px;
      }
    }
  }
}
</style>
