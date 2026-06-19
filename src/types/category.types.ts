export interface Subcategory {
  uuid: string
  name: string
  description: string
}

export interface Category {
  uuid: string
  company_uuid: string
  name: string
  description: string
  subcategories: Subcategory[]
}
