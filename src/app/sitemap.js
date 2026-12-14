import {projects} from '@/data/projects';
import {profile} from '@/data/profile';
export default function sitemap(){return ['','/engineering','/privacy',...projects.map(p=>'/work/'+p.id)].map(path=>({url:profile.site+path,changeFrequency:'monthly',priority:path===''?1:path.startsWith('/work/')?.8:.5}));}
