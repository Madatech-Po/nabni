// Generated from the live Supabase schema (project wubqoyzlaodchwldgkbt) on 2026-10-14.
// Regenerate after every migration instead of editing by hand.

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Lookup = {
  Row: { id: number; name_ar: string; name_en: string; is_active: boolean; created_at: string };
  Insert: { id?: never; name_ar: string; name_en: string; is_active?: boolean; created_at?: string };
  Update: { id?: never; name_ar?: string; name_en?: string; is_active?: boolean; created_at?: string };
  Relationships: [];
};

type OrderedLookup<Extra = {}> = {
  Row: Lookup['Row'] & { display_order: number } & Extra;
  Insert: Lookup['Insert'] & { display_order?: number } & Partial<Extra>;
  Update: Lookup['Update'] & { display_order?: number } & Partial<Extra>;
  Relationships: [];
};

type Relationship = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};

export type EducatorGender = 'male' | 'female';
export type EducatorVerificationStatus = 'pending' | 'verified' | 'rejected' | 'suspended';
export type UserRole = 'parent' | 'educator' | 'admin';
// 'removed' = hidden by an admin; only admins set it (set_request_status).
export type RequestStatus = 'open' | 'closed' | 'cancelled' | 'removed';
// Offers change status only through withdraw_offer / accept_offer / decline_offer (NAB-80).
export type OfferStatus = 'pending' | 'accepted' | 'declined' | 'withdrawn' | 'archived' | 'removed';

// admin_pilot_stats() (NAB-125). e2e accounts, [E2E] rows and admins are left out.
export type StatCount = { total: number; last_7_days: number };
export type AdminPilotStats = {
  parents: StatCount;
  educators: StatCount;
  educators_by_status: Record<EducatorVerificationStatus, number>;
  requests: { posted: StatCount } & Record<RequestStatus, number>;
  offers: { sent: StatCount } & Record<OfferStatus, number>;
  avg_offers_per_request: number | null;
  median_hours_to_first_offer: number | null;
  matches: StatCount;
  generated_at: string;
};

// public_home_stats() (NAB-123): aggregate counts only, callable by anyone.
export type PublicHomeStats = {
  verified_active_educators: number;
  open_requests: number;
  governorates_covered: number;
  accepted_offers_total: number;
};

export type Database = {
  __InternalSupabase: { PostgrestVersion: '14.15' };
  public: {
    Tables: {
      // NAB-155: Gulf countries. Readable by everyone (inactive rows too, so existing rows keep
      // their names); pickers must filter is_active. No client writes.
      countries: {
        Row: {
          id: number;
          code: string;
          name_ar: string;
          name_en: string;
          currency_code: string;
          currency_symbol_ar: string;
          timezone: string;
          dial_code: string;
          is_active: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      // Egyptian governorates are inactive since NAB-155 (still readable for existing rows).
      governorates: {
        Row: Lookup['Row'] & { country_id: number; sort_order: number };
        Insert: never;
        Update: never;
        Relationships: [
          { foreignKeyName: 'governorates_country_id_fkey'; columns: ['country_id']; isOneToOne: false; referencedRelation: 'countries'; referencedColumns: ['id'] },
        ];
      };
      cities: {
        Row: Lookup['Row'] & { governorate_id: number };
        Insert: Lookup['Insert'] & { governorate_id: number };
        Update: Lookup['Update'] & { governorate_id?: number };
        Relationships: [
          { foreignKeyName: 'cities_governorate_id_fkey'; columns: ['governorate_id']; isOneToOne: false; referencedRelation: 'governorates'; referencedColumns: ['id'] },
        ];
      };
      service_categories: OrderedLookup<{
        slug: string;
        description: string | null;
        icon: string | null;
        color: string | null;
        image_url: string | null;
      }>;
      education_levels: OrderedLookup<{ min_age: number; max_age: number }>;
      teaching_places: OrderedLookup<{ icon: string | null }>;
      pricing_units: OrderedLookup;
      verification_statuses: OrderedLookup<{ code: string }>;
      profiles: {
        Row: {
          id: string;
          role: UserRole;
          full_name: string;
          phone: string | null;
          avatar_url: string | null;
          governorate_id: number | null;
          city: string | null;
          is_active: boolean;
          onboarding_completed: boolean;
          /** NAB-155: the user's country and IANA timezone; NULL until they set them. */
          country_id: number | null;
          timezone: string | null;
          created_at: string;
          updated_at: string;
        };
        // Rows are created by the handle_new_user trigger; users may only update these columns.
        Insert: never;
        Update: {
          full_name?: string;
          phone?: string | null;
          avatar_url?: string | null;
          governorate_id?: number | null;
          city?: string | null;
          onboarding_completed?: boolean;
          country_id?: number | null;
          /** Must be a valid IANA name (profiles_timezone_valid). */
          timezone?: string | null;
        };
        Relationships: [
          { foreignKeyName: 'profiles_governorate_id_fkey'; columns: ['governorate_id']; isOneToOne: false; referencedRelation: 'governorates'; referencedColumns: ['id'] },
          { foreignKeyName: 'profiles_country_id_fkey'; columns: ['country_id']; isOneToOne: false; referencedRelation: 'countries'; referencedColumns: ['id'] },
        ];
      };
      educators: {
        Row: {
          id: string;
          user_id: string;
          full_name: string;
          phone: string;
          whatsapp_number: string | null;
          governorate_id: number | null;
          city_id: number | null;
          bio: string | null;
          profile_image: string | null;
          experience_years: number | null;
          gender: EducatorGender | null;
          verification_status: EducatorVerificationStatus | null;
          /** Admin's reason for rejected/suspended; NULL otherwise (NAB-97). Set by set_educator_verification(). */
          verification_reason: string | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name: string;
          phone: string;
          whatsapp_number?: string | null;
          governorate_id?: number | null;
          city_id?: number | null;
          bio?: string | null;
          profile_image?: string | null;
          experience_years?: number | null;
          gender?: EducatorGender | null;
        };
        Update: Partial<Database['public']['Tables']['educators']['Insert']>;
        Relationships: Relationship[];
      };
      educator_subjects: {
        Row: { id: string; educator_id: string; subject_id: number; created_at: string | null };
        Insert: { id?: string; educator_id: string; subject_id: number };
        Update: { educator_id?: string; subject_id?: number };
        Relationships: Relationship[];
      };
      educator_levels: {
        Row: { id: string; educator_id: string; level_id: number; created_at: string | null };
        Insert: { id?: string; educator_id: string; level_id: number };
        Update: { educator_id?: string; level_id?: number };
        Relationships: Relationship[];
      };
      educator_locations: {
        Row: {
          id: string;
          educator_id: string;
          governorate_id: number;
          city_id: number | null;
          address: string | null;
          created_at: string | null;
        };
        Insert: { id?: string; educator_id: string; governorate_id: number; city_id?: number | null; address?: string | null };
        Update: { governorate_id?: number; city_id?: number | null; address?: string | null };
        Relationships: Relationship[];
      };
      requests: {
        Row: {
          id: string;
          parent_id: string;
          service_category_id: number;
          education_level_id: number | null;
          teaching_place_id: number;
          governorate_id: number;
          city_id: number | null;
          area: string | null;
          student_age: number;
          description: string;
          preferred_educator_gender: EducatorGender | null;
          budget: number | null;
          pricing_unit_id: number | null;
          status: RequestStatus;
          /** NAB-155: set by the DB from governorate_id; not client-writable. */
          country_id: number;
          /** ISO 4217 currency of `budget`, from the request's country; not client-writable. */
          currency_code: string;
          created_at: string;
          updated_at: string;
        };
        // Column grants (NAB-51): status starts as 'open'; parent_id is set on insert only.
        Insert: {
          parent_id: string;
          service_category_id: number;
          education_level_id?: number | null;
          teaching_place_id: number;
          governorate_id: number;
          city_id?: number | null;
          area?: string | null;
          student_age: number;
          description: string;
          preferred_educator_gender?: EducatorGender | null;
          budget?: number | null;
          pricing_unit_id?: number | null;
        };
        Update: Partial<Omit<Database['public']['Tables']['requests']['Insert'], 'parent_id'>> & {
          status?: Exclude<RequestStatus, 'removed'>;
        };
        Relationships: [
          { foreignKeyName: 'requests_service_category_id_fkey'; columns: ['service_category_id']; isOneToOne: false; referencedRelation: 'service_categories'; referencedColumns: ['id'] },
          { foreignKeyName: 'requests_education_level_id_fkey'; columns: ['education_level_id']; isOneToOne: false; referencedRelation: 'education_levels'; referencedColumns: ['id'] },
          { foreignKeyName: 'requests_teaching_place_id_fkey'; columns: ['teaching_place_id']; isOneToOne: false; referencedRelation: 'teaching_places'; referencedColumns: ['id'] },
          { foreignKeyName: 'requests_governorate_id_fkey'; columns: ['governorate_id']; isOneToOne: false; referencedRelation: 'governorates'; referencedColumns: ['id'] },
          { foreignKeyName: 'requests_pricing_unit_id_fkey'; columns: ['pricing_unit_id']; isOneToOne: false; referencedRelation: 'pricing_units'; referencedColumns: ['id'] },
          { foreignKeyName: 'requests_parent_id_fkey'; columns: ['parent_id']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
          { foreignKeyName: 'requests_country_id_fkey'; columns: ['country_id']; isOneToOne: false; referencedRelation: 'countries'; referencedColumns: ['id'] },
        ];
      };
      offers: {
        Row: {
          id: string;
          request_id: string;
          educator_id: string;
          price: number;
          pricing_unit_id: number;
          schedule: string;
          start_date: string | null;
          notes: string | null;
          status: OfferStatus;
          /** NAB-155: currency of `price`, copied from the request at insert and frozen. */
          currency_code: string;
          created_at: string;
          updated_at: string;
        };
        // Column grants: educators set the content; status is never written directly.
        Insert: {
          request_id: string;
          educator_id: string;
          price: number;
          pricing_unit_id: number;
          schedule: string;
          start_date?: string | null;
          notes?: string | null;
        };
        Update: {
          price?: number;
          pricing_unit_id?: number;
          schedule?: string;
          start_date?: string | null;
          notes?: string | null;
        };
        Relationships: [
          { foreignKeyName: 'offers_request_id_fkey'; columns: ['request_id']; isOneToOne: false; referencedRelation: 'requests'; referencedColumns: ['id'] },
          { foreignKeyName: 'offers_educator_id_fkey'; columns: ['educator_id']; isOneToOne: false; referencedRelation: 'educators'; referencedColumns: ['id'] },
          { foreignKeyName: 'offers_pricing_unit_id_fkey'; columns: ['pricing_unit_id']; isOneToOne: false; referencedRelation: 'pricing_units'; referencedColumns: ['id'] },
        ];
      };
      // Read-only for admins; written only by the admin RPCs.
      admin_logs: {
        Row: {
          id: number;
          admin_id: string;
          action: string;
          target_type: string;
          target_id: string | null;
          details: Record<string, unknown>;
          created_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [
          { foreignKeyName: 'admin_logs_admin_id_fkey'; columns: ['admin_id']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
        ];
      };
      notifications: {
        Row: {
          id: string;
          recipient_id: string;
          type: string;
          title: string;
          body: string | null;
          link: string | null;
          data: Record<string, unknown>;
          read_at: string | null;
          created_at: string;
        };
        // Written only by notify() (NAB-106); clients mark rows read through the RPCs.
        Insert: never;
        Update: never;
        Relationships: [
          { foreignKeyName: 'notifications_recipient_id_fkey'; columns: ['recipient_id']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
        ];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string | null;
          phone: string | null;
          subject: string | null;
          message: string;
          sender_id: string | null;
          handled_at: string | null;
          handled_by: string | null;
          created_at: string;
        };
        // Written only by submit_contact_message() / mark_contact_message_handled() (NAB-124);
        // only active admins can read it.
        Insert: never;
        Update: never;
        Relationships: [
          { foreignKeyName: 'contact_messages_sender_id_fkey'; columns: ['sender_id']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
          { foreignKeyName: 'contact_messages_handled_by_fkey'; columns: ['handled_by']; isOneToOne: false; referencedRelation: 'profiles'; referencedColumns: ['id'] },
        ];
      };
    };
    Views: {
      educator_directory: {
        Row: {
          id: string;
          full_name: string;
          bio: string | null;
          profile_image: string | null;
          experience_years: number | null;
          gender: EducatorGender | null;
          governorate_id: number | null;
          governorate_name_ar: string | null;
          city_id: number | null;
          city_name_ar: string | null;
          subject_ids: number[];
          level_ids: number[];
          location_governorate_ids: number[];
          created_at: string | null;
          /** NAB-155: country of the educator's governorate. */
          country_id: number | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      is_admin: { Args: Record<string, never>; Returns: boolean };
      set_educator_verification: {
        Args: { p_educator_id: string; p_status: EducatorVerificationStatus; p_reason?: string | null };
        Returns: EducatorVerificationStatus;
      };
      set_profile_active: {
        Args: { p_user_id: string; p_active: boolean; p_reason?: string | null };
        Returns: boolean;
      };
      set_request_status: {
        Args: { p_request_id: string; p_status: RequestStatus; p_reason?: string | null };
        Returns: RequestStatus;
      };
      withdraw_offer: { Args: { p_offer_id: string }; Returns: OfferStatus };
      accept_offer: { Args: { p_offer_id: string }; Returns: OfferStatus };
      decline_offer: { Args: { p_offer_id: string }; Returns: OfferStatus };
      get_offer_contact: {
        Args: { p_offer_id: string };
        Returns: { full_name: string; phone: string | null; whatsapp_number: string | null }[];
      };
      my_offering_educator_id: { Args: Record<string, never>; Returns: string | null };
      remove_offer: { Args: { p_offer_id: string; p_reason?: string | null }; Returns: OfferStatus };
      mark_notification_read: { Args: { p_id: string }; Returns: undefined };
      mark_all_notifications_read: { Args: Record<string, never>; Returns: number };
      // NAB-124: anon + authenticated. Errors: SQLSTATE 23514 with message contact_name_invalid /
      // contact_email_invalid / contact_phone_invalid / contact_subject_invalid /
      // contact_message_invalid / contact_reply_channel_required; PT429 contact_rate_limited.
      submit_contact_message: {
        Args: {
          p_name: string;
          p_email: string | null;
          p_phone: string | null;
          p_subject: string | null;
          p_message: string;
        };
        Returns: string;
      };
      // NAB-124: admins only; returns handled_at (the original one if already handled).
      mark_contact_message_handled: { Args: { p_id: string }; Returns: string };
      // NAB-125: admins only (insufficient_privilege otherwise).
      admin_pilot_stats: { Args: Record<string, never>; Returns: AdminPilotStats };
      // NAB-123: anon + authenticated.
      public_home_stats: { Args: Record<string, never>; Returns: PublicHomeStats };
      // Not executable by clients (EXECUTE revoked from anon/authenticated); listed for server-side use.
      notify: {
        Args: {
          p_recipient: string;
          p_type: string;
          p_title: string;
          p_body?: string | null;
          p_link?: string | null;
          p_data?: Record<string, unknown>;
        };
        Returns: string | null;
      };
      // Not executable by clients either (NAB-111): one notify() per active admin; returns how many.
      notify_admins: {
        Args: {
          p_type: string;
          p_title: string;
          p_body?: string | null;
          p_link?: string | null;
          p_data?: Record<string, unknown>;
        };
        Returns: number;
      };
    };
    Enums: {
      educator_gender: EducatorGender;
      educator_verification_status: EducatorVerificationStatus;
      offer_status: OfferStatus;
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicSchema = Database['public'];

export type Tables<T extends keyof (PublicSchema['Tables'] & PublicSchema['Views'])> =
  (PublicSchema['Tables'] & PublicSchema['Views'])[T] extends { Row: infer R } ? R : never;
