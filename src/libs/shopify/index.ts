import { createShopify } from './client'

export const makeShopify = () => {
  // Shopify Storefront API configuration
  const SHOPIFY_STOREFRONT_ACCESS_TOKEN =
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  const SHOPIFY_STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN

  if (!SHOPIFY_STOREFRONT_ACCESS_TOKEN) {
    throw new Error('NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN is required')
  }

  if (!SHOPIFY_STORE_DOMAIN) {
    throw new Error('NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN is required')
  }
  return createShopify({
    storeDomain: SHOPIFY_STORE_DOMAIN,
    accessToken: SHOPIFY_STOREFRONT_ACCESS_TOKEN
  })
}
