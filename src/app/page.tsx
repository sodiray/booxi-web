import { makeShopify } from '@/libs/shopify/index'
import { HomeScene } from './scene'

export default async function Home() {
  const shopify = makeShopify()

  const products = await shopify.products.list()

  return <HomeScene products={products} />
}
