export interface CreateRoleDTO {
  name: string;
  description: string;
}

export interface CreateAttributeDTO {
  name: string;
  description: string;
}
export interface RolePermission {
  attribute_id: string;
  permission_id: string[]; 
}
export interface CreateRoleRequest {
  name: string;
  description: string;
  permissions: RolePermission[];
}