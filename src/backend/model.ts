import type { Brand } from 'ts-brand'

export type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json }

export type JsonObject = { [key: string]: Json | undefined }

export type Model = 
  | 'user' 
  | 'product' 
  | 'collection' 
  | 'cart'
  | 'customer'
  | 'order'
  | 'shop'
  | 'product_option'
  | 'inventory_item'
  | 'comment'
  | 'discount_code'
  | 'shipping_rate'
  | 'fulfillment'
  | 'payment_method'
  | 'transaction'
  | 'metafield'

export type Id<M extends Model> = `${M}_${string}`
export type UserRole = 'user' | 'admin'
export type UserState = 'active' | 'deactivated'

//
// File Storage Util Types
//

export type FileName = Brand<string, 'file-name'>
export type BucketName = Brand<string, 'bucket-name'>

export type FileAddress = {
  bucket: BucketName
  name: FileName
}

//
// Worker Util Types
//

export type WorkflowReference = {
  timestamp: number
  workflowId: string
  runId: string
}

//
// SHARED PROTOCOLS
//

export interface Deleteable {
  deletedAt: Date | null
  deleted: boolean
}

export interface Createable {
  createdAt: Date
}

export interface Updateable {
  updatedAt: Date
}

/**
 * Returns the given type without the $related property. For
 * objects (typically from the database) that have relationships
 * to others we put those relationships in the $related field so
 * it's very explicit when you're accessing them (since it's a bit
 * dangerous cus they can be there sometimes and not be there other
 * times).
 */
export type Only<TModelType extends { $related: any }> = Omit<
  TModelType,
  '$related'
>

export type Related<TModelType extends { $related: any }> =
  TModelType['$related']

//
//  USERS
//
//  The User and UserWithAuthentication models are stored in the same
//  table (users) in the database. Anytime we read the user we
//  ignore the authentication values for security and force the
//  app to specifically query for the user auth to get it.
//

export interface User extends Createable, Updateable {
  id: Id<'user'>
  email: string
  name: string
  roles: UserRole[]
  state: UserState

  _passwordHash: string | null
  _passwordReset: null | {
    requestedAt: number
    code: string
  }

  $related: {

  }
}

//
//  Product
//

export interface Product {
  id: Id<'product'>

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
  onlineStoreUrl: string | null
  totalInventory: number | null
  tracksInventory: boolean
  status: string
  images: Array<{
    id: string
    url: string
    altText: string | null
    width: number | null
    height: number | null
  }>
  variants: Array<{
    id: string
    title: string
    sku: string
    availableForSale: boolean
    price: {
      amount: string
      currencyCode: string
    }
    compareAtPrice: {
      amount: string
      currencyCode: string
    } | null
    selectedOptions: Array<{
      name: string
      value: string
    }>
  }>
}

//
//  Collection
//

export interface Collection {
  id: Id<'collection'>

  title: string
  handle: string
  description: string
  descriptionHtml: string
  updatedAt: string
  image: {
    id: string
    url: string
    altText: string | null
    width: number | null
    height: number | null
  } | null
}

//
//  Cart
//

export interface Cart {
  id: Id<'cart'>

  checkoutUrl: string | null
  createdAt: string
  updatedAt: string
  note: string | null
  totalQuantity: number
  cost: {
    subtotalAmount: {
      amount: string
      currencyCode: string
    }
    totalAmount: {
      amount: string
      currencyCode: string
    }
    totalTaxAmount: {
      amount: string
      currencyCode: string
    } | null
  }
  lines: Array<{
    id: string
    quantity: number
    cost: {
      subtotalAmount: {
        amount: string
        currencyCode: string
      }
      totalAmount: {
        amount: string
        currencyCode: string
      }
    }
    merchandise: {
      id: string
      title: string
      handle: string
      image: {
        id: string
        url: string
        altText: string | null
        width: number | null
        height: number | null
      } | null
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
  }>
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

//
//  Customer
//

export interface Customer {
  id: Id<'customer'>

  email: string
  firstName: string | null
  lastName: string | null
  phone: string | null
  acceptsMarketing: boolean
  createdAt: string
  updatedAt: string
  defaultAddress: CustomerAddress | null
  addresses: CustomerAddress[]
  orders: Order[]
  tags: string[]
  note: string | null
  acceptsMarketingUpdatedAt: string | null
  emailMarketingConsent: {
    marketingState: 'SUBSCRIBED' | 'NOT_SUBSCRIBED' | 'UNSUBSCRIBED'
    marketingOptInLevel: 'SINGLE_OPT_IN' | 'DOUBLE_OPT_IN'
  } | null
}

export interface CustomerAddress {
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

export interface CustomerAccessToken {
  accessToken: string
  expiresAt: string
}

//
//  Order
//

export interface Order {
  id: Id<'order'>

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
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  subtotalPriceSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  totalTaxSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  totalShippingPriceSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  currentTotalPriceSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  currentSubtotalPriceSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  currentTotalTaxSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  currentTotalShippingPriceSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  customerLocale: string | null
  lineItems: OrderLineItem[]
  shippingAddress: CustomerAddress | null
  billingAddress: CustomerAddress | null
  fulfillments: Fulfillment[]
  customer: Customer | null
  tags: string[]
  note: string | null
  test: boolean
  financialStatus: 'AUTHORIZED' | 'PAID' | 'PARTIALLY_PAID' | 'PARTIALLY_REFUNDED' | 'PENDING' | 'REFUNDED' | 'VOIDED'
  fulfillmentStatus: 'FULFILLED' | 'PARTIALLY_FULFILLED' | 'UNFULFILLED'
  displayFinancialStatus: string
  displayFulfillmentStatus: string
}

export interface OrderLineItem {
  id: string
  quantity: number
  title: string
  variant: {
    id: string
    title: string
    sku: string
    price: {
      amount: string
      currencyCode: string
    }
    image: {
      id: string
      url: string
      altText: string | null
      width: number | null
      height: number | null
    } | null
  } | null
  originalTotalSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
  discountedTotalSet: {
    shopMoney: {
      amount: string
      currencyCode: string
    }
    presentmentMoney: {
      amount: string
      currencyCode: string
    }
  }
}

//
//  Shop
//

export interface Shop {
  id: Id<'shop'>

  name: string
  description: string | null
  primaryDomain: {
    url: string
    host: string
  }
  currencyCode: string
  moneyFormat: string
  weightUnit: string
  shipsToCountries: string[]
  availableStorefronts: Array<{
    handle: string
    title: string
  }>
  privacyPolicy: ShopPolicy | null
  refundPolicy: ShopPolicy | null
  shippingPolicy: ShopPolicy | null
  subscriptionPolicy: ShopPolicy | null
  termsOfService: ShopPolicy | null
}

export interface ShopPolicy {
  id: string
  title: string
  url: string
  body: string
}

//
//  Product Option
//

export interface ProductOption {
  id: Id<'product_option'>

  name: string
  values: string[]
  position: number
}

//
//  Inventory
//

export interface InventoryItem {
  id: Id<'inventory_item'>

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
  cost: {
    amount: string
    currencyCode: string
  } | null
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

//
//  Comment
//

export interface Comment {
  id: Id<'comment'>

  content: string
  contentHtml: string
  author: {
    name: string
    email: string
  }
  createdAt: string
  updatedAt: string
}

//
//  Discount
//

export interface DiscountCode {
  id: Id<'discount_code'>

  code: string
  title: string | null
  summary: string | null
  status: 'ACTIVE' | 'EXPIRED' | 'SCHEDULED'
  usageLimit: number | null
  appliesOncePerCustomer: boolean
  customerSelection: {
    all: boolean
    customers: Customer[]
  }
  startsAt: string | null
  endsAt: string | null
  minimumRequirement: {
    subtotalAmount: {
      amount: string
      currencyCode: string
    } | null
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

//
//  Shipping
//

export interface ShippingRate {
  id: string
  title: string
  handle: string
  available: boolean
  price: {
    amount: string
    currencyCode: string
  }
  compareAtPrice: {
    amount: string
    currencyCode: string
  } | null
  deliveryEstimate: {
    timeInTransit: {
      min: number
      max: number
    }
  } | null
}

//
//  Fulfillment
//

export interface Fulfillment {
  id: Id<'fulfillment'>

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
  lineItems: FulfillmentLineItem[]
}

export interface FulfillmentLineItem {
  id: string
  quantity: number
  lineItem: OrderLineItem
}

//
//  Payment
//

export interface PaymentMethod {
  id: Id<'payment_method'>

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

export interface Transaction {
  id: Id<'transaction'>

  status: 'SUCCESS' | 'FAILURE' | 'PENDING'
  kind: 'SALE' | 'REFUND' | 'AUTHORIZATION' | 'CAPTURE' | 'VOID'
  amount: {
    amount: string
    currencyCode: string
  }
  processedAt: string | null
  gateway: string
  test: boolean
  authorizationCode: string | null
  authorizationExpiresAt: string | null
  errorCode: string | null
  errorMessage: string | null
}

//
//  Metafield
//

export interface Metafield {
  id: Id<'metafield'>

  namespace: string
  key: string
  value: string
  type: string
  description: string | null
  createdAt: string
  updatedAt: string
}

