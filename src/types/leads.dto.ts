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


  record_id?: string | null;
  account_owner_id?: string | null;
  account_name?: string | null;
  parent_account_id?: string | null;
  account_type?: string | null;
  billing_street?: string | null;
  shipping_street?: string | null;
  billing_city?: string | null;
  shipping_city?: string | null;
  billing_state?: string | null;
  shipping_state?: string | null;
  billing_code?: string | null;
  shipping_code?: string | null;
  billing_country?: string | null;
  shipping_country?: string | null;
  territories?: string | null;
  ship_to_address?: string | null;
  email?: string | null;
  dea_lic_num?: string | null;
  dea_expiration?: Date | null;
  pharmacy_expiration?: Date | null;
  pharmacy_lic_num?: string | null;
  ship_to_city?: string | null;
  ship_to_postal_code?: string | null;
  idn_parent?: string | null;
  price_list?: string | null;
  shipped_to_state?: string | null;
  billed_to_state?: string | null;
  net_payment_terms?: string | null;
  group_purchasing_organization?: string | null;
  onboarding_date?: Date | null;
  primary_specialty?: string | null;
  medical_license_number?: string | null;
  medical_license_expiration_date?: Date | null;
  npi_expiration?: Date | null;
  npi_lic_num?: string | null;
  billing_attention?: string | null;
  shipping_attention?: string | null;
  cencora_id?: string | null;
  besse_acc_id?: string | null;
}
export interface CreateLeadTypeDTO {
  name: string;
  type: string;
  category: string[];
  gpo_idn_tag: string;
}

export interface CreateLeadStageDTO {
  roleId: string;
  account_type: string;
  stage_of_lead: string[];
  userId?: string;
}
