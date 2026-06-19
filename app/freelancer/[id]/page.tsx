import { FreelancerProfilePage } from '@/components/freelancer/FreelancerProfilePage';

interface PageProps {
  params: { id: string };
}

/**
 * Next.js App Router page stub.
 * The live Vite SPA routes /freelancer/[id] via MainApp ViewState.
 */
export default function FreelancerPage({ params }: PageProps) {
  return <FreelancerProfilePage freelancerId={params.id} />;
}
