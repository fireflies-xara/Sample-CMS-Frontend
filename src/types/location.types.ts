export interface Location {
  uuid: string
  company_uuid: string
  name: string
  phone: string
  address: string
  city: string
  state: string
  country: string
  pincode: string
  status: 'ACTIVE' | 'INACTIVE'
}
