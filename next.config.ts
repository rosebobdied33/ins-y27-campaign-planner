import type { NextConfig } from 'next';
const basePath=process.env.PLANNER_BASE_PATH || '';
// Static exports inline these public values; refuse to ship a disconnected workshop.
if(process.env.NODE_ENV==='production'&&(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)){
  throw new Error('Production export requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.');
}
const config: NextConfig = {
  output:'export', basePath, env:{NEXT_PUBLIC_PLANNER_BASE_PATH:basePath}, trailingSlash:true, turbopack:{root:process.cwd()},
  devIndicators:false, poweredByHeader:false, agentRules:false,
};
export default config;
