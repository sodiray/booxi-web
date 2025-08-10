import { mappers } from './mappers'
import type {
  CartAddResponse,
  CartCreateResponse,
  CartRemoveResponse,
  CartResponse,
  CartUpdateLineResponse,
  CartUpdateResponse,
  CollectionResponse,
  CollectionsResponse,
  CustomerAccessTokenCreateResponse,
  CustomerAccessTokenDeleteResponse,
  CustomerCreateResponse,
  CustomerRecoverResponse,
  CustomerResetResponse,
  CustomerResponse,
  CustomerUpdateResponse,
  OrderResponse,
  OrdersResponse,
  ProductResponse,
  ProductsByCollectionResponse,
  ProductsResponse,
  ShopResponse
} from './types'

import type {
  Cart,
  Collection,
  Customer,
  Order,
  Product,
  Shop
} from '@/backend/model'
import {
  CART_FRAGMENT,
  COLLECTION_FRAGMENT,
  CUSTOMER_FRAGMENT,
  ORDER_FRAGMENT,
  PRODUCT_FRAGMENT
} from './gql'

export const createShopify = (config: {
  storeDomain: string
  accessToken: string
}) => {
  // Helper function to execute GraphQL queries
  const executeQuery = async <T>(
    config: {
      storeDomain: string
      accessToken: string
    },
    query: string,
    variables?: Record<string, any>
  ): Promise<T> => {
    const response = await fetch(
      `https://${config.storeDomain}/api/2024-01/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': config.accessToken
        },
        body: JSON.stringify({
          query,
          variables
        })
      }
    )

    if (!response.ok) {
      throw new Error(
        `Shopify API error: ${response.status} ${response.statusText}`
      )
    }

    const result = await response.json()

    if (result.errors) {
      console.error('Shopify GraphQL errors:', result.errors)
      throw new Error('Failed to fetch data from Shopify')
    }

    return result.data as T
  }

  return {
    // Products
    products: {
      list: async ({ first = 20 }: { first?: number } = {}): Promise<
        Product[]
      > => {
        const query = `
          ${PRODUCT_FRAGMENT}
          query GetProducts($first: Int!) {
            products(first: $first) {
              edges {
                node {
                  ...ProductFragment
                }
              }
            }
          }
        `
        const response = await executeQuery<ProductsResponse>(config, query, {
          first
        })
        return response.products.edges.map(edge => mappers.toProduct(edge.node))
      },

      get: async ({ handle }: { handle: string }): Promise<Product | null> => {
        const query = `
          ${PRODUCT_FRAGMENT}
          query GetProduct($handle: String!) {
            product(handle: $handle) {
              ...ProductFragment
            }
          }
        `
        const response = await executeQuery<ProductResponse>(config, query, {
          handle
        })
        return response.product ? mappers.toProduct(response.product) : null
      },

      search: async ({
        query: searchQuery,
        first = 20
      }: {
        query: string
        first?: number
      }): Promise<Product[]> => {
        const query = `
          ${PRODUCT_FRAGMENT}
          query SearchProducts($query: String!, $first: Int!) {
            products(query: $query, first: $first) {
              edges {
                node {
                  ...ProductFragment
                }
              }
            }
          }
        `
        const response = await executeQuery<ProductsResponse>(config, query, {
          query: searchQuery,
          first
        })
        return response.products.edges.map(edge => mappers.toProduct(edge.node))
      },

      getByCollection: async ({
        collectionHandle,
        first = 20
      }: {
        collectionHandle: string
        first?: number
      }): Promise<Product[]> => {
        const query = `
          ${PRODUCT_FRAGMENT}
          query GetProductsByCollection($handle: String!, $first: Int!) {
            collection(handle: $handle) {
              products(first: $first) {
                edges {
                  node {
                    ...ProductFragment
                  }
                }
              }
            }
          }
        `
        const response = await executeQuery<ProductsByCollectionResponse>(
          config,
          query,
          {
            handle: collectionHandle,
            first
          }
        )
        return response.collection.products.edges.map(edge =>
          mappers.toProduct(edge.node)
        )
      }
    },

    // Collections
    collections: {
      list: async ({ first = 20 }: { first?: number } = {}): Promise<
        Collection[]
      > => {
        const query = `
          ${COLLECTION_FRAGMENT}
          query GetCollections($first: Int!) {
            collections(first: $first) {
              edges {
                node {
                  ...CollectionFragment
                }
              }
            }
          }
        `
        const response = await executeQuery<CollectionsResponse>(
          config,
          query,
          { first }
        )
        return response.collections.edges.map(edge =>
          mappers.toCollection(edge.node)
        )
      },

      get: async ({
        handle
      }: {
        handle: string
      }): Promise<Collection | null> => {
        const query = `
          ${COLLECTION_FRAGMENT}
          query GetCollection($handle: String!) {
            collection(handle: $handle) {
              ...CollectionFragment
            }
          }
        `
        const response = await executeQuery<CollectionResponse>(config, query, {
          handle
        })
        return response.collection
          ? mappers.toCollection(response.collection)
          : null
      }
    },

    // Cart
    cart: {
      get: async ({ id }: { id: string }): Promise<Cart | null> => {
        const query = `
          ${CART_FRAGMENT}
          query GetCart($id: ID!) {
            cart(id: $id) {
              ...CartFragment
            }
          }
        `
        const response = await executeQuery<CartResponse>(config, query, { id })
        return response.cart ? mappers.toCart(response.cart) : null
      },

      create: async ({
        input
      }: {
        input: {
          lines?: Array<{ merchandiseId: string; quantity: number }>
          note?: string
        }
      }): Promise<{
        cart: Cart
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CART_FRAGMENT}
          mutation CartCreate($input: CartInput!) {
            cartCreate(input: $input) {
              cart {
                ...CartFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CartCreateResponse>(config, query, {
          input
        })
        return {
          cart: mappers.toCart(response.cartCreate.cart),
          userErrors: response.cartCreate.userErrors
        }
      },

      update: async ({
        id,
        input
      }: {
        id: string
        input: { note?: string }
      }): Promise<{
        cart: Cart
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CART_FRAGMENT}
          mutation CartUpdate($id: ID!, $input: CartInput!) {
            cartUpdate(id: $id, input: $input) {
              cart {
                ...CartFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CartUpdateResponse>(config, query, {
          id,
          input
        })
        return {
          cart: mappers.toCart(response.cartUpdate.cart),
          userErrors: response.cartUpdate.userErrors
        }
      },

      addLines: async ({
        id,
        lines
      }: {
        id: string
        lines: Array<{
          merchandiseId: string
          quantity: number
          attributes?: Array<{ key: string; value: string }>
        }>
      }): Promise<{
        cart: Cart
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CART_FRAGMENT}
          mutation CartLinesAdd($id: ID!, $lines: [CartLineInput!]!) {
            cartLinesAdd(id: $id, lines: $lines) {
              cart {
                ...CartFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CartAddResponse>(config, query, {
          id,
          lines
        })
        return {
          cart: mappers.toCart(response.cartLinesAdd.cart),
          userErrors: response.cartLinesAdd.userErrors
        }
      },

      removeLines: async ({
        id,
        lineIds
      }: {
        id: string
        lineIds: string[]
      }): Promise<{
        cart: Cart
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CART_FRAGMENT}
          mutation CartLinesRemove($id: ID!, $lineIds: [ID!]!) {
            cartLinesRemove(id: $id, lineIds: $lineIds) {
              cart {
                ...CartFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CartRemoveResponse>(config, query, {
          id,
          lineIds
        })
        return {
          cart: mappers.toCart(response.cartLinesRemove.cart),
          userErrors: response.cartLinesRemove.userErrors
        }
      },

      updateLines: async ({
        id,
        lines
      }: {
        id: string
        lines: Array<{
          id: string
          quantity: number
          attributes?: Array<{ key: string; value: string }>
        }>
      }): Promise<{
        cart: Cart
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CART_FRAGMENT}
          mutation CartLinesUpdate($id: ID!, $lines: [CartLineUpdateInput!]!) {
            cartLinesUpdate(id: $id, lines: $lines) {
              cart {
                ...CartFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CartUpdateLineResponse>(
          config,
          query,
          { id, lines }
        )
        return {
          cart: mappers.toCart(response.cartLinesUpdate.cart),
          userErrors: response.cartLinesUpdate.userErrors
        }
      }
    },

    // Customers
    customers: {
      get: async ({ id }: { id: string }): Promise<Customer | null> => {
        const query = `
          ${CUSTOMER_FRAGMENT}
          query GetCustomer($id: ID!) {
            customer(id: $id) {
              ...CustomerFragment
            }
          }
        `
        const response = await executeQuery<CustomerResponse>(config, query, {
          id
        })
        return response.customer ? mappers.toCustomer(response.customer) : null
      },

      create: async ({
        input
      }: {
        input: {
          email: string
          password: string
          firstName?: string
          lastName?: string
          phone?: string
          acceptsMarketing?: boolean
        }
      }): Promise<{
        customer: Customer
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CUSTOMER_FRAGMENT}
          mutation CustomerCreate($input: CustomerInput!) {
            customerCreate(input: $input) {
              customer {
                ...CustomerFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CustomerCreateResponse>(
          config,
          query,
          { input }
        )
        return {
          customer: mappers.toCustomer(response.customerCreate.customer),
          userErrors: response.customerCreate.userErrors
        }
      },

      update: async ({
        id,
        input
      }: {
        id: string
        input: {
          firstName?: string
          lastName?: string
          phone?: string
          acceptsMarketing?: boolean
        }
      }): Promise<{
        customer: Customer
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CUSTOMER_FRAGMENT}
          mutation CustomerUpdate($id: ID!, $input: CustomerInput!) {
            customerUpdate(id: $id, input: $input) {
              customer {
                ...CustomerFragment
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CustomerUpdateResponse>(
          config,
          query,
          { id, input }
        )
        return {
          customer: mappers.toCustomer(response.customerUpdate.customer),
          userErrors: response.customerUpdate.userErrors
        }
      },

      accessToken: {
        create: async ({
          input
        }: {
          input: { email: string; password: string }
        }): Promise<{
          customerAccessToken: { accessToken: string; expiresAt: string } | null
          userErrors: Array<{ field: string[]; message: string }>
        }> => {
          const query = `
            mutation CustomerAccessTokenCreate($input: CustomerAccessTokenInput!) {
              customerAccessTokenCreate(input: $input) {
                customerAccessToken {
                  accessToken
                  expiresAt
                }
                userErrors {
                  field
                  message
                }
              }
            }
          `
          const response =
            await executeQuery<CustomerAccessTokenCreateResponse>(
              config,
              query,
              { input }
            )
          return {
            customerAccessToken:
              response.customerAccessTokenCreate.customerAccessToken,
            userErrors: response.customerAccessTokenCreate.userErrors
          }
        },

        delete: async ({
          customerAccessToken
        }: {
          customerAccessToken: string
        }): Promise<{
          deletedAccessToken: string
          deletedCustomerAccessTokenId: string
          userErrors: Array<{ field: string[]; message: string }>
        }> => {
          const query = `
            mutation CustomerAccessTokenDelete($customerAccessToken: String!) {
              customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
                deletedAccessToken
                deletedCustomerAccessTokenId
                userErrors {
                  field
                  message
                }
              }
            }
          `
          const response =
            await executeQuery<CustomerAccessTokenDeleteResponse>(
              config,
              query,
              { customerAccessToken }
            )
          return {
            deletedAccessToken:
              response.customerAccessTokenDelete.deletedAccessToken,
            deletedCustomerAccessTokenId:
              response.customerAccessTokenDelete.deletedCustomerAccessTokenId,
            userErrors: response.customerAccessTokenDelete.userErrors
          }
        }
      },

      recover: async ({
        email
      }: {
        email: string
      }): Promise<{
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          mutation CustomerRecover($email: String!) {
            customerRecover(email: $email) {
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CustomerRecoverResponse>(
          config,
          query,
          { email }
        )
        return {
          userErrors: response.customerRecover.userErrors
        }
      },

      reset: async ({
        id,
        input
      }: {
        id: string
        input: { password: string; resetToken: string }
      }): Promise<{
        customer: Customer
        customerAccessToken: { accessToken: string; expiresAt: string }
        userErrors: Array<{ field: string[]; message: string }>
      }> => {
        const query = `
          ${CUSTOMER_FRAGMENT}
          mutation CustomerReset($id: ID!, $input: CustomerResetInput!) {
            customerReset(id: $id, input: $input) {
              customer {
                ...CustomerFragment
              }
              customerAccessToken {
                accessToken
                expiresAt
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const response = await executeQuery<CustomerResetResponse>(
          config,
          query,
          { id, input }
        )
        return {
          customer: mappers.toCustomer(response.customerReset.customer),
          customerAccessToken: response.customerReset.customerAccessToken,
          userErrors: response.customerReset.userErrors
        }
      }
    },

    // Orders
    orders: {
      list: async ({ first = 20 }: { first?: number } = {}): Promise<
        Order[]
      > => {
        const query = `
          ${ORDER_FRAGMENT}
          query GetOrders($first: Int!) {
            orders(first: $first) {
              edges {
                node {
                  ...OrderFragment
                }
              }
            }
          }
        `
        const response = await executeQuery<OrdersResponse>(config, query, {
          first
        })
        return response.orders.edges.map(edge => mappers.toOrder(edge.node))
      },

      get: async ({ id }: { id: string }): Promise<Order | null> => {
        const query = `
          ${ORDER_FRAGMENT}
          query GetOrder($id: ID!) {
            order(id: $id) {
              ...OrderFragment
            }
          }
        `
        const response = await executeQuery<OrderResponse>(config, query, {
          id
        })
        return response.order ? mappers.toOrder(response.order) : null
      }
    },

    // Shop
    shop: {
      get: async (): Promise<Shop> => {
        const query = `
          query GetShop {
            shop {
              name
              description
              primaryDomain {
                url
                host
              }
              currencyCode
              moneyFormat
            }
          }
        `
        const response = await executeQuery<ShopResponse>(config, query)
        return mappers.toShop(response.shop)
      }
    },

    // Execute custom GraphQL query
    query: async <T>({
      query,
      variables
    }: {
      query: string
      variables?: Record<string, any>
    }): Promise<T> => {
      return executeQuery<T>(config, query, variables)
    }
  }
}
