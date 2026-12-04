import React from "react";
import Head from "next/head";
import Layout from "../components/Layout";

// Hidden page: intentionally not linked from the navigation or any other page.
// Used as the privacy policy URL for personal tooling (e.g. Google OAuth consent screen).

const CONTACT_EMAIL = "marcelreppi@gmail.com";
const LAST_UPDATED = "December 4, 2026";

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="space-y-3">
    <h2 className="text-2xl font-medium medium-font text-blue-700">{title}</h2>
    {children}
  </section>
);

const Privacy: React.FC = () => {
  return (
    <Layout pageTitle="Privacy Policy" description="Privacy policy of marcelreppi.com and related personal tools.">
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="page-title">Privacy Policy</div>
      <div className="space-y-8 text-lg">
        <p className="text-base opacity-70">Last updated: {LAST_UPDATED}</p>

        <p>
          This privacy policy explains how Marcel Reppenhagen ("I", "me") handles personal data in connection with
          the website marcelreppi.com and the personal, non-commercial software tools I operate for my own use
          (together the "Services").
        </p>

        <Section title="Controller">
          <p>
            Marcel Reppenhagen, Berlin, Germany. Contact: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </Section>

        <Section title="Website">
          <p>
            When you visit this website, the hosting provider (Vercel Inc.) processes technical data such as your IP
            address, browser type and the time of access in server logs. This is necessary to deliver the website and
            keep it secure (Art. 6(1)(f) GDPR).
          </p>
          <p>
            I use a self-hosted instance of Umami, a privacy-friendly analytics tool, to count page views. Umami does
            not use cookies, does not track you across websites and does not store your IP address. The data is
            aggregated and used only to understand how the website is used.
          </p>
        </Section>

        <Section title="Personal tools and Google user data">
          <p>
            Some of my personal tools connect to Google services (such as Gmail and Google Calendar) via OAuth. These
            tools are used exclusively by me and only access my own Google account after I have explicitly granted
            permission.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Data accessed: email messages and metadata, drafts and calendar events of my own account.</li>
            <li>Purpose: personal productivity, such as summarizing my inbox, reminders and preparing drafts.</li>
            <li>Google user data is not sold, not shared with third parties for advertising and not used to train generalized AI models.</li>
            <li>OAuth tokens are stored locally on my own device and can be revoked at any time at myaccount.google.com/permissions.</li>
          </ul>
          <p>
            The use and transfer of information received from Google APIs adheres to the{" "}
            <a
              className="underline"
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </Section>

        <Section title="Retention">
          <p>
            Personal data is stored only as long as it is needed for the purposes described above or as required by
            law.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Under the GDPR you have the right to access, rectify, erase and restrict the processing of your personal
            data, the right to data portability and the right to object. You also have the right to lodge a complaint
            with a data protection supervisory authority. To exercise your rights, contact me at the email address
            above.
          </p>
        </Section>

        <Section title="Changes">
          <p>I may update this policy from time to time. The current version is always available on this page.</p>
        </Section>
      </div>
    </Layout>
  );
};

export default Privacy;
