import { get, post } from '../utils/request';
export async function getCaseList() {
    const response = await get('/cases');
    return response.data;
}
export async function getCaseDetail(id) {
    const response = await get(`/cases/${id}`);
    return response.data;
}
export async function investigate(caseId, entryPoint) {
    const response = await post('/investigate', { caseId, entryPoint });
    return response.data;
}
export async function validateRule(caseId, ruleText, clues) {
    const response = await post('/inference/rule', { caseId, ruleText, clues });
    return response.data;
}
export async function accuse(caseId, suspectId, evidenceIds, ruleId) {
    const response = await post('/inference/accuse', { caseId, suspectId, evidenceIds, ruleId });
    return response.data;
}
//# sourceMappingURL=case.js.map