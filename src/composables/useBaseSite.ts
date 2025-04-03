import { useData } from 'vitepress';

const data = useData();

export default data.site.value.base.replace(/\/$/, '');
