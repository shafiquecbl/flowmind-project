import { redirect } from 'next/navigation';

// Root page — redirect to dashboard or login
// Reference: docs/sdlc-phases/phase5_wireframes.md Navigation Map
export default function Home() {
  redirect('/dashboard');
}
