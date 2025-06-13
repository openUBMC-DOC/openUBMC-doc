import type { CollectDocsBodyT, CollectDocsListQueryT } from '@/@types/type-collect.ts';
import { request } from '@/shared/axios';

/**
 * 添加收藏
 */
export const addCollectApi = (params: CollectDocsBodyT) => {
  return request.post('/api-collect/v1/collect_article/add', { paths: [params] });
};

/**
 * 取消收藏
 */
export const removeCollectApi = (params: CollectDocsBodyT) => {
  return request.post('/api-collect/v1/collect_article/remove', { paths: [params] });
};

/**
 * 判断是否收藏
 */

export const getCollectStatusApi = (params: CollectDocsBodyT) => {
  return request.get('/api-collect/v1/collect_article/is_exist', {
    params,
  });
};
