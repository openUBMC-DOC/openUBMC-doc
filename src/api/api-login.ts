/**
 * @file  登录接口配置文件
 * */

import { request } from '@/shared/axios';
import type { AxiosResponse } from '@/shared/axios';
import { getUserAuth } from '@/utils/login';
import { ElMessage } from 'element-plus';

/**
 * 获取授权的相关回调链接
 */
type queryPermissionParams = {
  community: string;
};
export function queryPermission(params: queryPermissionParams) {
  
  const url = '/api-omapi/oneid/user/permission';
  const token = getUserAuth();
  return request
    .get(url, {
      params,
      global: true,
      headers: {
        token,
      },
    })
    .then((res: AxiosResponse) => {
      return res.data
    })
    .catch((err) => {
      const message = err?.response?.data?.message || '';
      if (message && message !== 'token expires') {
        ElMessage({
          type: 'error',
          message: err.message,
        });
      }
    });
}
