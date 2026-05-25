import { get, post } from '../utils/request'
import type { User } from '../types'

export interface UserResponse {
  code: number
  data: User
  message: string
}

export interface PurchaseResponse {
  code: number
  data: {
    success: boolean
    message: string
    remainingCoins: number
    newEnergy?: number
  }
  message: string
}

export async function getUserInfo(): Promise<User> {
  const response = await get<UserResponse>('/user')
  return response.data
}

export async function buyEnergy(amount: number): Promise<PurchaseResponse['data']> {
  const response = await post<PurchaseResponse>('/user/energy', { amount })
  return response.data
}

export async function purchaseItem(itemId: string): Promise<PurchaseResponse['data']> {
  const response = await post<PurchaseResponse>('/user/purchase', { itemId })
  return response.data
}
