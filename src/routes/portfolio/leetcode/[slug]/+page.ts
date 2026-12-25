import { error } from '@sveltejs/kit';

export type SubmissionData = {
  html_content: string;
  submissions: {
    time: number;
    language: string;
    runtime: number;
    memory: number;
    accepted: boolean;
    code_content: string;
  }[];
};

export async function load({ params, fetch }) {
  const response = await fetch(`/leetcode/${params.slug}.json`);

  if (!response.ok) {
    error(404, 'Not Found');
  }

  const json = (await response.json()) as SubmissionData;

  return json;
}
