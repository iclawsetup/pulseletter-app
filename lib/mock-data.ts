export type MockProfile = {
  id: string;
  display_name: string;
  public_slug: string;
};

export type MockSubscriber = {
  id: string;
  creator_id: string;
  name: string;
  email: string;
  source: string;
  notes: string | null;
  created_at: string;
};

export type MockIssue = {
  id: string;
  creator_id: string;
  subject: string;
  preview_text: string | null;
  body: string;
  status: "draft" | "published";
  created_at: string;
  published_at: string | null;
};

export const MOCK_PROFILE: MockProfile = {
  id: "demo-creator",
  display_name: "Maya Rivera",
  public_slug: "maya-strength",
};

export const MOCK_SUBSCRIBERS: MockSubscriber[] = [
  {
    id: "sub_1",
    creator_id: MOCK_PROFILE.id,
    name: "Jordan Miles",
    email: "jordan@example.com",
    source: "Instagram bio",
    notes: "Downloaded the glute guide",
    created_at: "2026-03-10T09:30:00.000Z",
  },
  {
    id: "sub_2",
    creator_id: MOCK_PROFILE.id,
    name: "Ava Brooks",
    email: "ava@example.com",
    source: "TikTok CTA",
    notes: "Interested in 1:1 coaching",
    created_at: "2026-03-11T14:00:00.000Z",
  },
  {
    id: "sub_3",
    creator_id: MOCK_PROFILE.id,
    name: "Chris Park",
    email: "chris@example.com",
    source: "Challenge landing page",
    notes: null,
    created_at: "2026-03-12T17:45:00.000Z",
  },
];

export const MOCK_ISSUES: MockIssue[] = [
  {
    id: "issue_1",
    creator_id: MOCK_PROFILE.id,
    subject: "3 tweaks for a better upper-body day",
    preview_text: "A cleaner training split your subscribers will actually use.",
    body: "This week’s issue breaks down three simple upper-body adjustments fitness creators can share with their audience to increase consistency and make workouts feel more approachable.",
    status: "draft",
    created_at: "2026-03-13T08:00:00.000Z",
    published_at: null,
  },
  {
    id: "issue_2",
    creator_id: MOCK_PROFILE.id,
    subject: "The 5-day reset that grows trust",
    preview_text: "How to package a lead magnet without making it feel generic.",
    body: "This issue shows how a short reset challenge can act as both a lead magnet and a trust-building sequence for new subscribers coming from Instagram and TikTok.",
    status: "published",
    created_at: "2026-03-08T11:20:00.000Z",
    published_at: "2026-03-09T07:00:00.000Z",
  },
];
