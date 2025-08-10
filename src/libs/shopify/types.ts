// Base GraphQL response types
export type ShopifyImage = {
  id: string
  url: string
  altText: string
  width: number
  height: number
}

export type ShopifyPrice = {
  amount: string
  currencyCode: string
}

export type ShopifySelectedOption = {
  name: string
  value: string
}

export type ShopifyProductVariant = {
  id: string
  title: string
  sku: string
  availableForSale: boolean
  price: ShopifyPrice
  compareAtPrice?: ShopifyPrice
  selectedOptions: ShopifySelectedOption[]
}

export type ShopifyProduct = {
  id: string
  title: string
  handle: string
  description: string
  descriptionHtml: string
  availableForSale: boolean
  productType: string
  tags: string[]
  createdAt: string
  updatedAt: string
  publishedAt: string
  vendor: string
  onlineStoreUrl: string
  images: {
    edges: Array<{
      node: ShopifyImage
    }>
  }
  variants: {
    edges: Array<{
      node: ShopifyProductVariant
    }>
  }
}

export type ShopifyCollection = {
  id: string
  title: string
  handle: string
  description: string
  descriptionHtml: string
  updatedAt: string
  image?: ShopifyImage
}

export type ShopifyShop = {
  name: string
  description: string
  primaryDomain: {
    url: string
    host: string
  }
  currencyCode: string
  moneyFormat: string
}

export type ShopifyCart = {
  id: string
  checkoutUrl: string | null
  createdAt: string
  updatedAt: string
  note: string | null
  totalQuantity: number
  cost: {
    subtotalAmount: ShopifyPrice
    totalAmount: ShopifyPrice
    totalTaxAmount: ShopifyPrice | null
  }
  lines: {
    edges: Array<{
      node: {
        id: string
        quantity: number
        cost: {
          subtotalAmount: ShopifyPrice
          totalAmount: ShopifyPrice
        }
        merchandise: {
          id: string
          title: string
          handle: string
          image: ShopifyImage | null
          product: {
            id: string
            title: string
            handle: string
            vendor: string
          }
        }
        attributes: Array<{
          key: string
          value: string
        }>
      }
    }>
  }
  buyerIdentity: {
    countryCode: string | null
    customer: {
      id: string
      email: string
      firstName: string | null
      lastName: string | null
      phone: string | null
    } | null
    email: string | null
    phone: string | null
  } | null
}

export type ShopifyCustomer = {
  id: string
  email: string
  firstName: string | null
  lastName: string | null
  phone: string | null
  acceptsMarketing: boolean
  createdAt: string
  updatedAt: string
  defaultAddress: ShopifyCustomerAddress | null
  addresses: ShopifyCustomerAddress[]
  tags: string[]
  note: string | null
  acceptsMarketingUpdatedAt: string | null
  emailMarketingConsent: {
    marketingState: 'SUBSCRIBED' | 'NOT_SUBSCRIBED' | 'UNSUBSCRIBED'
    marketingOptInLevel: 'SINGLE_OPT_IN' | 'DOUBLE_OPT_IN'
  } | null
}

export type ShopifyCustomerAddress = {
  id: string
  firstName: string | null
  lastName: string | null
  company: string | null
  address1: string
  address2: string | null
  city: string
  province: string
  country: string
  zip: string
  phone: string | null
}

export type ShopifyOrder = {
  id: string
  name: string
  email: string
  phone: string | null
  createdAt: string
  updatedAt: string
  processedAt: string | null
  cancelledAt: string | null
  cancelReason: string | null
  edited: boolean
  totalPriceSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  subtotalPriceSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  totalTaxSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  totalShippingPriceSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  currentTotalPriceSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  currentSubtotalPriceSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  currentTotalTaxSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  currentTotalShippingPriceSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  customerLocale: string | null
  lineItems: {
    edges: Array<{
      node: ShopifyOrderLineItem
    }>
  }
  shippingAddress: ShopifyCustomerAddress | null
  billingAddress: ShopifyCustomerAddress | null
  tags: string[]
  note: string | null
  test: boolean
  financialStatus: 'AUTHORIZED' | 'PAID' | 'PARTIALLY_PAID' | 'PARTIALLY_REFUNDED' | 'PENDING' | 'REFUNDED' | 'VOIDED'
  fulfillmentStatus: 'FULFILLED' | 'PARTIALLY_FULFILLED' | 'UNFULFILLED'
  displayFinancialStatus: string
  displayFulfillmentStatus: string
}

export type ShopifyOrderLineItem = {
  id: string
  quantity: number
  title: string
  variant: {
    id: string
    title: string
    sku: string
    price: ShopifyPrice
    image: ShopifyImage | null
  } | null
  originalTotalSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
  discountedTotalSet: {
    shopMoney: ShopifyPrice
    presentmentMoney: ShopifyPrice
  }
}

export type ShopifyProductOption = {
  id: string
  name: string
  values: string[]
  position: number
}

export type ShopifyInventoryItem = {
  id: string
  sku: string | null
  tracked: boolean
  countryCodeOfOrigin: string | null
  provinceCodeOfOrigin: string | null
  harmonizedSystemCode: string | null
  countryHarmonizedSystemCodes: Array<{
    countryCode: string
    harmonizedSystemCode: string
  }>
  requiresShipping: boolean
  cost: ShopifyPrice | null
  inventoryLevels: Array<{
    available: number
    location: {
      id: string
      name: string
      address: {
        address1: string | null
        address2: string | null
        city: string
        country: string
        countryCode: string
        latitude: number | null
        longitude: number | null
        phone: string | null
        province: string
        provinceCode: string
        zip: string
      }
      fulfillsOnlineOrders: boolean
      hasActiveInventory: boolean
      hasLocalPickup: boolean
      shipsInventory: boolean
    }
  }>
}

export type ShopifyComment = {
  id: string
  content: string
  contentHtml: string
  author: {
    name: string
    email: string
  }
  createdAt: string
  updatedAt: string
}

export type ShopifyDiscountCode = {
  id: string
  code: string
  title: string | null
  summary: string | null
  status: 'ACTIVE' | 'EXPIRED' | 'SCHEDULED'
  usageLimit: number | null
  appliesOncePerCustomer: boolean
  customerSelection: {
    all: boolean
    customers: ShopifyCustomer[]
  }
  startsAt: string | null
  endsAt: string | null
  minimumRequirement: {
    subtotalAmount: ShopifyPrice | null
    quantity: number | null
  } | null
  customerGets: {
    value: {
      amount: string
      currencyCode: string
    } | {
      percentage: number
    }
    items: Array<{
      id: string
      title: string
    }>
  }
  shippingEntitlements: Array<{
    targetType: string
    targetSelection: string
    title: string
  }>
}

export type ShopifyShippingRate = {
  id: string
  title: string
  handle: string
  available: boolean
  price: ShopifyPrice
  compareAtPrice: ShopifyPrice | null
  deliveryEstimate: {
    timeInTransit: {
      min: number
      max: number
    }
  } | null
}

export type ShopifyFulfillment = {
  id: string
  status: 'SUCCESS' | 'PENDING' | 'OPEN' | 'FAILURE' | 'CANCELLED' | 'ERROR' | 'IN_TRANSIT'
  trackingCompany: string | null
  trackingNumbers: string[]
  trackingUrls: string[]
  receipt: {
    testcase: boolean
    authorization: string | null
  } | null
  createdAt: string
  updatedAt: string
  estimatedDeliveryAt: string | null
  deliveredAt: string | null
  lineItems: ShopifyFulfillmentLineItem[]
}

export type ShopifyFulfillmentLineItem = {
  id: string
  quantity: number
  lineItem: ShopifyOrderLineItem
}

export type ShopifyPaymentMethod = {
  id: string
  type: string
  name: string
  instrument: {
    brand: string
    expiryMonth: number
    expiryYear: number
    lastDigits: string
    maskedNumber: string
  } | null
}

export type ShopifyTransaction = {
  id: string
  status: 'SUCCESS' | 'FAILURE' | 'PENDING'
  kind: 'SALE' | 'REFUND' | 'AUTHORIZATION' | 'CAPTURE' | 'VOID'
  amount: ShopifyPrice
  processedAt: string | null
  gateway: string
  test: boolean
  authorizationCode: string | null
  authorizationExpiresAt: string | null
  errorCode: string | null
  errorMessage: string | null
}

export type ShopifyMetafield = {
  id: string
  namespace: string
  key: string
  value: string
  type: string
  description: string | null
  createdAt: string
  updatedAt: string
}

// GraphQL response types
export type ProductsResponse = {
  products: {
    edges: Array<{
      node: ShopifyProduct
    }>
  }
}

export type ProductResponse = {
  product: ShopifyProduct
}

export type CollectionsResponse = {
  collections: {
    edges: Array<{
      node: ShopifyCollection
    }>
  }
}

export type CollectionResponse = {
  collection: ShopifyCollection
}

export type ProductsByCollectionResponse = {
  collection: {
    products: {
      edges: Array<{
        node: ShopifyProduct
      }>
    }
  }
}

export type ShopResponse = {
  shop: ShopifyShop
}

export type CartResponse = {
  cart: ShopifyCart
}

export type CartCreateResponse = {
  cartCreate: {
    cart: ShopifyCart
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CartUpdateResponse = {
  cartUpdate: {
    cart: ShopifyCart
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CartAddResponse = {
  cartLinesAdd: {
    cart: ShopifyCart
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CartRemoveResponse = {
  cartLinesRemove: {
    cart: ShopifyCart
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CartUpdateLineResponse = {
  cartLinesUpdate: {
    cart: ShopifyCart
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CustomerResponse = {
  customer: ShopifyCustomer
}

export type CustomerCreateResponse = {
  customerCreate: {
    customer: ShopifyCustomer
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CustomerUpdateResponse = {
  customerUpdate: {
    customer: ShopifyCustomer
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CustomerAccessTokenCreateResponse = {
  customerAccessTokenCreate: {
    customerAccessToken: {
      accessToken: string
      expiresAt: string
    }
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CustomerAccessTokenDeleteResponse = {
  customerAccessTokenDelete: {
    deletedAccessToken: string
    deletedCustomerAccessTokenId: string
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CustomerRecoverResponse = {
  customerRecover: {
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type CustomerResetResponse = {
  customerReset: {
    customer: ShopifyCustomer
    customerAccessToken: {
      accessToken: string
      expiresAt: string
    }
    userErrors: Array<{
      field: string[]
      message: string
    }>
  }
}

export type OrdersResponse = {
  orders: {
    edges: Array<{
      node: ShopifyOrder
    }>
  }
}

export type OrderResponse = {
  order: ShopifyOrder
}

export type ProductOptionsResponse = {
  productOptions: {
    edges: Array<{
      node: ShopifyProductOption
    }>
  }
}

export type ProductOptionResponse = {
  productOption: ShopifyProductOption
}

export type InventoryItemsResponse = {
  inventoryItems: {
    edges: Array<{
      node: ShopifyInventoryItem
    }>
  }
}

export type InventoryItemResponse = {
  inventoryItem: ShopifyInventoryItem
}

export type CommentsResponse = {
  comments: {
    edges: Array<{
      node: ShopifyComment
    }>
  }
}

export type CommentResponse = {
  comment: ShopifyComment
}

export type DiscountCodesResponse = {
  discountCodes: {
    edges: Array<{
      node: ShopifyDiscountCode
    }>
  }
}

export type DiscountCodeResponse = {
  discountCode: ShopifyDiscountCode
}

export type ShippingRatesResponse = {
  shippingRates: ShopifyShippingRate[]
}

export type FulfillmentsResponse = {
  fulfillments: {
    edges: Array<{
      node: ShopifyFulfillment
    }>
  }
}

export type FulfillmentResponse = {
  fulfillment: ShopifyFulfillment
}

export type PaymentMethodsResponse = {
  paymentMethods: {
    edges: Array<{
      node: ShopifyPaymentMethod
    }>
  }
}

export type PaymentMethodResponse = {
  paymentMethod: ShopifyPaymentMethod
}

export type TransactionsResponse = {
  transactions: {
    edges: Array<{
      node: ShopifyTransaction
    }>
  }
}

export type TransactionResponse = {
  transaction: ShopifyTransaction
}

export type MetafieldsResponse = {
  metafields: {
    edges: Array<{
      node: ShopifyMetafield
    }>
  }
}

export type MetafieldResponse = {
  metafield: ShopifyMetafield
}
