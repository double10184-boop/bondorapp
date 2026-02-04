"use server"
import { kv } from '@vercel/kv';

export async function saveJobs(jobs: any[]) {
  try {
    await kv.set('bondor_jobs', jobs);
    return { success: true };
  } catch (e) {
    return { success: false };
  }
}

export async function getJobs() {
  try {
    const jobs = await kv.get('bondor_jobs');
    return jobs || [];
  } catch (e) {
    return [];
  }
}
