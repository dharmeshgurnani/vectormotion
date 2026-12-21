import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { repoUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What the VectorMotion website collects.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Policy"
      description="VectorMotion is a free, open-source project. The website has no accounts, payments, or forms."
    >
      <h2>Analytics</h2>
      <p>
        The website may use Google Analytics and Microsoft Clarity to understand which pages are used. These tools may use cookies and collect
        data such as pages viewed, approximate location, device, and browser. You can block them in your browser settings.
      </p>

      <h2>Installed blocks</h2>
      <p>The blocks you copy or install contain no tracking.</p>

      <h2>Questions</h2>
      <p>
        Open an issue on <a href={repoUrl}>GitHub</a>.
      </p>
    </LegalPage>
  );
}
