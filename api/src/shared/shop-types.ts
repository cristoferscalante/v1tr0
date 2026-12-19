export interface Plan {
  id: string
  name: string
  price: number
  billingPeriod?: string
  features: string[]
  folios: number
  isPopular?: boolean
  cta: string
}

export interface PackageProduct {
  id: string
  name: string
  description: string
  image: string
  price: number
  features: string[]
}

export interface FolioRecharge {
  id: string
  quantity: number
  price: number
  savings?: number
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  stock: number
  featured?: boolean
  badge?: string
  likes?: number
  brand?: string
  subcategory?: string
  highlights?: string[]
  uses?: string[]
  delivery?: string
  images?: string[]
  cutout?: boolean
}
