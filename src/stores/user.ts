import { defineStore } from 'pinia';

/**
 * 用户基本信息
 */
export const useUserInfoStore = defineStore('userInfo', {
  state: () => {
    return {
      company: '', // 公司
      email: '', // 邮箱
      identities: [], // 绑定的三方账号信息
      nickname: '', // 用户昵称
      phone: '', // 手机号
      phoneCountryCode: '',
      photo: '', // 头像
      signedUp: '', // 注册时间
      username: '', // 用户名
      userId: '',
    };
  },
});
