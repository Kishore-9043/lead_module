export interface UpdateLeadDTO {
    lead_name?: string;
    leadTypeId?: string | null;
    website?: string | null;
    phone?: string | null;
    lead_type?: string | null;
    lead_type_categories?: string | null;
    address?: string | null;
    city?: string | null;
    country?: string | null;
    primary_contact_name?: string | null;
    primary_contact_title?: string | null;
    primary_contact_email?: string | null;
    primary_contact_phone?: string | null;
    gpo_idn_tag?: string | null;
    notes?: string | null;
    lead_source?: string | null;
    territory?: string | null;
    potential_value?: number | null;
    is_active?: boolean;
    designation?: string | null;
    alternate_phone?: string | null;
    industry?: string | null;
    product_interest?: string | null;
    region?: string | null;
    zipcode?: string | null;
    lead_stage?: string | null;
    next_follow_up?: Date | null;
    lead_status?: string | null;
    assigneeTo?: string | null;
    userId?: string | null;
    status?: string | null;
  }

  export interface CreateLeadTypeDTO {
    name: string;
    type: string;
    category: string[];
    gpo_idn_tag: string;
  }
  