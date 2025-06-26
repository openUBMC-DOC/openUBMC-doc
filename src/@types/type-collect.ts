type CollectTypeT = 0 | 1; // 0: docs, 1: blog

export interface CollectDocsBodyT {
  path: string;
  doc_type: CollectTypeT;
  article_path?: string; // 收藏时必传，取消时不传
}

export interface CollectDocsListQueryT {
  page: number;
  pageSize: number;
  type: CollectTypeT;
}
