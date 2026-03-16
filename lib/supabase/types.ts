export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      creator_profiles: {
        Row: {
          created_at: string;
          display_name: string | null;
          id: string;
          public_slug: string;
        };
        Insert: {
          created_at?: string;
          display_name?: string | null;
          id: string;
          public_slug: string;
        };
        Update: {
          created_at?: string;
          display_name?: string | null;
          id?: string;
          public_slug?: string;
        };
        Relationships: [];
      };
      newsletter_issues: {
        Row: {
          body: string;
          created_at: string;
          creator_id: string;
          id: string;
          preview_text: string | null;
          published_at: string | null;
          status: "draft" | "published";
          subject: string;
        };
        Insert: {
          body: string;
          created_at?: string;
          creator_id: string;
          id?: string;
          preview_text?: string | null;
          published_at?: string | null;
          status?: "draft" | "published";
          subject: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          creator_id?: string;
          id?: string;
          preview_text?: string | null;
          published_at?: string | null;
          status?: "draft" | "published";
          subject?: string;
        };
        Relationships: [];
      };
      subscribers: {
        Row: {
          created_at: string;
          creator_id: string;
          email: string;
          id: string;
          name: string;
          notes: string | null;
          source: string;
        };
        Insert: {
          created_at?: string;
          creator_id: string;
          email: string;
          id?: string;
          name: string;
          notes?: string | null;
          source: string;
        };
        Update: {
          created_at?: string;
          creator_id?: string;
          email?: string;
          id?: string;
          name?: string;
          notes?: string | null;
          source?: string;
        };
        Relationships: [];
      };
    };
  };
};
