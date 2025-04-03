import { request } from '@/shared/axios';
import { getUserAuth } from '@/utils/login';

/**
 * 获取用户信息
 * @param {string} community 社区名
 * @returns {Promise<ResponseT> } 用户信息
 */
export function getUserInfo(community: string) {
  const token = getUserAuth();
  const url = `/api-omapi/oneid/personal/center/user?community=${community}`;
  return request
    .get(url, {
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 更新用户信息
 * @param {Object} params 用户参数
 * @param {string} params.nickname 用户昵称
 * @param {string} params.company 公司
 * @returns 没有返回值
 */
export function putUserInfo(params: { nickname?: string; company?: string }) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/update/baseInfo';
  return request
    .post(url, params, {
      showError: false,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 获取验证图片  以及token
 * @param {Object} params 参数
 * @param {string} params.captchaType
 * @returns {Promise<ResponseT>}
 */
export function postVerifyImage(params: { captchaType: string }) {
  const url = '/api-omapi/oneid/captcha/get';
  return request.post(url, params).then((res) => {
    return res.data;
  });
}

/**
 * 验证图片
 * @param {Object} params 参数
 * @param {string} params.captchaType
 * @param {string} params.pointJson
 * @param {string} params.token
 * @returns {Promise<ResponseT>}
 */
export function checkVerifyImage(params: { captchaType: string; pointJson: string; token: string }) {
  const url = '/api-omapi/oneid/captcha/check';
  return request.post(url, params).then((res) => {
    return res.data;
  });
}

/**
 * 发送修改密码的验证码
 */
export function sendCodeCaptcha(params: any) {
  const url = '/api-omapi/oneid/captcha/sendCode';

  return request.get(url, { showError: false, params }).then((res) => {
    return res.data;
  });
}

/**
 * 重置密码验证码
 */
export function resetPwdVerify(params: any) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/reset/password/verify';
  return request
    .post(url, params, {
      showError: false,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 重置密码
 */
export function resetPwd(params: any) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/reset/password';
  return request
    .post(url, params, {
      showError: false,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 获取publickey
 */
export function getPublicKey() {
  const url = '/api-omapi/oneid/public/key';
  const token = getUserAuth();
  return request
    .get(url, {
      showError: false,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 发送手机/邮箱的验证码
 */
export function sendCodeModify(params: any) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/sendcode';

  return request
    .get(url, {
      showError: false,
      params,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 修改手机/邮箱
 */
export function modifyAccount(params: any) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/update/account';

  return request
    .get(url, {
      showError: false,
      params,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 绑定手机/邮箱
 */
export function bindAccount(params: any) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/bind/account';

  return request
    .get(url, {
      showError: false,
      params,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 更新头像
 */
export function updatePhoto(params: any) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/update/photo';

  return request
    .post(url, params, {
      showError: false,
      headers: {
        token,
        'Content-Type': 'multipart/form-data',
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 获取三方信息
 */
export function getThirdPartyInfo() {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/conn/list';

  return request
    .get(url, {
      showError: false,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 解绑第三方账号
 * @param {Object} params 参数
 * @param {string} params.platform 平台标识
 * @param {string} params.community 社区标识
 */
export function unbindThirdParty(params: { platform: string; community: string }) {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/unlink/account';
  return request
    .get(url, {
      showError: false,
      params,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}

/**
 * 注销账号
 * @returns {Promise<ResponseT> }
 */
export function deleteAccount() {
  const token = getUserAuth();
  const url = '/api-omapi/oneid/delete/user';
  return request
    .get(url, {
      showError: false,
      headers: {
        token,
      },
    })
    .then((res) => {
      return res.data;
    });
}
