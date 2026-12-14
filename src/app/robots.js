import {profile} from '@/data/profile';
export default function robots(){return {rules:{userAgent:'*',allow:'/',disallow:['/dashboard','/api/']},sitemap:profile.site+'/sitemap.xml'};}
