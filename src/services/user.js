import { get, post } from '../utils/request';
export async function getUserInfo() {
    const response = await get('/user');
    return response.data;
}
export async function buyEnergy(amount) {
    const response = await post('/user/energy', { amount });
    return response.data;
}
export async function purchaseItem(itemId) {
    const response = await post('/user/purchase', { itemId });
    return response.data;
}
//# sourceMappingURL=user.js.map