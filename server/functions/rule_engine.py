#!/usr/bin/env python3
"""
规则推导引擎 - 核心匹配算法实现
实现四层匹配：语义相似度、关键词命中、表述模板匹配、矛盾覆盖度
"""

import json
import re
from typing import List, Dict, Any, Optional, Tuple

class RuleDerivationEngine:
    def __init__(self):
        self.rules = self._load_rules()
        self.keyword_patterns = self._build_keyword_patterns()

    def _load_rules(self) -> List[Dict]:
        """从规则库加载所有规则"""
        return [
            {
                "id": "rule_time_fold",
                "name": "时间折叠",
                "nameEn": "Time Fold",
                "type": "evidence",
                "difficulty": "primary",
                "pollutionTarget": "时间戳证据",
                "behavior": "案发时间线索全部反向",
                "templates": [
                    "时间好像倒过来了",
                    "这个时间不太对",
                    "时间顺序好像反了",
                    "时钟是不是坏了",
                    "时间线索指向相反方向",
                    "时间戳有问题",
                    "案发时间需要反过来看",
                    "时间线是颠倒的",
                    "时间顺序不对劲",
                    "时间证据被污染了",
                    "时钟走反了",
                    "时间方向相反",
                    "时间需要倒推",
                    "时间线索指向错误方向",
                    "时间轴是反的"
                ],
                "keywords": ["时间", "倒", "反", "顺序", "时钟", "时间戳", "时间线", "时间轴"],
                "contradictionCount": 2
            },
            {
                "id": "rule_money_reverse",
                "name": "金钱反向",
                "nameEn": "Money Reverse",
                "type": "evidence",
                "difficulty": "primary",
                "pollutionTarget": "金钱类证据",
                "behavior": "涉及金钱的线索指向无辜者",
                "templates": [
                    "钱的方向反了",
                    "这笔钱应该是给他的",
                    "付款方向有问题",
                    "金钱线索指向错误的人",
                    "资金流向相反",
                    "谁给谁钱搞混了",
                    "金钱关系颠倒",
                    "付钱方向反了",
                    "收款人弄反了",
                    "金钱证据指向无辜者",
                    "钱的方向不对",
                    "这笔钱搞反了",
                    "金钱指向问题",
                    "资金方向相反",
                    "谁欠谁的钱反了"
                ],
                "keywords": ["钱", "付款", "资金", "流向", "收款人", "金钱", "欠"],
                "contradictionCount": 2
            },
            {
                "id": "rule_mirror_testimony",
                "name": "镜像证词",
                "nameEn": "Mirror Testimony",
                "type": "testimony",
                "difficulty": "intermediate",
                "pollutionTarget": "NPC输出模块",
                "behavior": "NPC回答 = 原始答案 + 玩家假设",
                "templates": [
                    "你刚才说...所以...",
                    "根据你之前问的...",
                    "就像你猜测的那样",
                    "你提到过这个可能性",
                    "你之前假设过...",
                    "你的思路是对的，但...",
                    "结合你之前的疑问...",
                    "你好像已经知道答案了",
                    "顺着你的思路...",
                    "你怀疑的方向...",
                    "你问过这个问题...",
                    "根据你的推测...",
                    "你好像已经有答案了",
                    "你的怀疑有道理",
                    "你问的问题暗示了..."
                ],
                "keywords": ["你说", "你问", "你猜", "你怀疑", "你的思路", "根据你", "你提到"],
                "contradictionCount": 3
            },
            {
                "id": "rule_silence_law",
                "name": "沉默法则",
                "nameEn": "Silence Law",
                "type": "testimony",
                "difficulty": "intermediate",
                "pollutionTarget": "NPC表达抑制机制",
                "behavior": "沉默10秒后真话自动漏出",
                "templates": [
                    "（沉默）...等等，我刚才说什么了",
                    "（停顿）...算了，当我没说",
                    "（犹豫）...好吧，实际上...",
                    "（回避）...这个嘛...其实...",
                    "（支吾）...我不确定...（自言自语）...好吧真相是...",
                    "（回避问题）...你先说...算了告诉你吧",
                    "（不说话）...其实...",
                    "（回避）...这事不重要...（小声）...其实..."
                ],
                "keywords": ["沉默", "停顿", "犹豫", "回避", "支吾", "自言自语", "小声"],
                "contradictionCount": 3
            },
            {
                "id": "rule_identity_swap",
                "name": "身份置换",
                "nameEn": "Identity Swap",
                "type": "logic",
                "difficulty": "intermediate",
                "pollutionTarget": "身份证据",
                "behavior": "受害者与嫌疑人证据互换",
                "templates": [
                    "我好像变成了他",
                    "身份搞混了",
                    "我是谁来着",
                    "他说的话其实是我做的",
                    "我们好像换位置了",
                    "角色互换了",
                    "身份证据有问题",
                    "我和他的关系反了",
                    "证词里的主语要换一下",
                    "身份线索指向错误的人",
                    "这个人的证据其实是另一个人的",
                    "我和他的角色颠倒了",
                    "身份需要互换",
                    "证据上的名字要换",
                    "角色混乱了"
                ],
                "keywords": ["身份", "换", "角色", "搞混", "颠倒", "互换"],
                "contradictionCount": 4
            },
            {
                "id": "rule_reverse_causality",
                "name": "反向因果",
                "nameEn": "Reverse Causality",
                "type": "logic",
                "difficulty": "intermediate",
                "pollutionTarget": "动机链",
                "behavior": "动机指向相反方向",
                "templates": [
                    "动机好像反了",
                    "因果关系需要倒过来看",
                    "原因和结果反了",
                    "动机链指向相反方向",
                    "为什么变成怎么了",
                    "动机需要反推",
                    "原因结果颠倒",
                    "因果倒置",
                    "动机指向错误",
                    "原因导致相反结果",
                    "逻辑链条是反的",
                    "动机方向相反",
                    "因果关系搞反了",
                    "为了...所以...",
                    "动机反了"
                ],
                "keywords": ["动机", "因果", "原因", "结果", "反", "倒", "逻辑"],
                "contradictionCount": 4
            },
            {
                "id": "rule_evidence_ghost",
                "name": "证据幽灵",
                "nameEn": "Evidence Ghost",
                "type": "evidence",
                "difficulty": "advanced",
                "pollutionTarget": "物证存在性",
                "behavior": "某条证据只有凶手才能看到",
                "templates": [
                    "有一把刀...等等这把刀哪来的",
                    "我记得看到过...但想不起来在哪",
                    "这个证据好像只有我见过",
                    "其他人好像看不到这个",
                    "证据是幻觉吗",
                    "这条线索从哪来的",
                    "这证据好像只存在于我的记忆里",
                    "没人相信我看到了...",
                    "这个证物是真实的吗",
                    "我确信我看到了..."
                ],
                "keywords": ["证据", "看到", "记忆", "幻觉", "存在", "真实"],
                "contradictionCount": 5
            },
            {
                "id": "rule_logic_mirror",
                "name": "逻辑镜",
                "nameEn": "Logic Mirror",
                "type": "logic",
                "difficulty": "advanced",
                "pollutionTarget": "整体逻辑链",
                "behavior": "真相与表象完全相反",
                "templates": [
                    "一切都是反的",
                    "真相和表面相反",
                    "需要反过来想",
                    "逻辑全部颠倒",
                    "表象欺骗了你",
                    "所有线索指向相反方向",
                    "真相藏在对立面",
                    "反过来看就对了",
                    "逻辑镜面效应",
                    "你需要反向思考"
                ],
                "keywords": ["反", "相反", "颠倒", "对立面", "镜面", "反向"],
                "contradictionCount": 6
            }
        ]

    def _build_keyword_patterns(self) -> Dict[str, re.Pattern]:
        """构建关键词匹配模式"""
        patterns = {}
        for rule in self.rules:
            keywords = rule.get("keywords", [])
            if keywords:
                pattern = re.compile(r'\b(' + '|'.join(re.escape(k) for k in keywords) + r')\b', re.IGNORECASE)
                patterns[rule["id"]] = pattern
        return patterns

    def _calculate_semantic_similarity(self, user_input: str, template: str) -> float:
        """计算语义相似度（简化版：基于词重叠）"""
        input_tokens = set(user_input.lower().replace("?", "").replace("！", "").replace("。", "").split())
        template_tokens = set(template.lower().replace("?", "").replace("！", "").replace("。", "").split())
        
        if not input_tokens or not template_tokens:
            return 0.0
        
        intersection = input_tokens & template_tokens
        union = input_tokens | template_tokens
        
        if not union:
            return 0.0
        
        return len(intersection) / len(union)

    def _semantic_matching(self, user_input: str) -> Tuple[str, float]:
        """语义相似度匹配（40%权重）"""
        best_match = None
        highest_score = 0.0
        
        for rule in self.rules:
            for template in rule.get("templates", []):
                score = self._calculate_semantic_similarity(user_input, template)
                if score > highest_score:
                    highest_score = score
                    best_match = rule["id"]
        
        return best_match, highest_score * 0.4

    def _keyword_matching(self, user_input: str) -> Tuple[str, float]:
        """关键词命中匹配（30%权重）"""
        best_match = None
        highest_count = 0
        
        for rule_id, pattern in self.keyword_patterns.items():
            matches = pattern.findall(user_input)
            count = len(matches)
            if count > highest_count:
                highest_count = count
                best_match = rule_id
        
        if highest_count > 0:
            return best_match, min(highest_count / 3, 1.0) * 0.3
        
        return best_match, 0.0

    def _template_matching(self, user_input: str) -> Tuple[str, float]:
        """表述模板匹配（20%权重）"""
        input_lower = user_input.lower()
        
        for rule in self.rules:
            for template in rule.get("templates", []):
                template_lower = template.lower()
                if input_lower in template_lower or template_lower in input_lower:
                    return rule["id"], 0.2
        
        return None, 0.0

    def _contradiction_coverage(self, user_input: str, contradictions: List[str]) -> float:
        """矛盾覆盖度匹配（10%权重）"""
        if not contradictions:
            return 0.1
        
        covered = 0
        for contradiction in contradictions:
            if contradiction.lower() in user_input.lower():
                covered += 1
        
        return (covered / len(contradictions)) * 0.1

    def match_rule(self, user_input: str, contradictions: List[str] = None) -> Dict[str, Any]:
        """
        综合四层匹配算法，返回最佳匹配规则
        """
        contradictions = contradictions or []
        
        scores = []
        
        for rule in self.rules:
            score = 0.0
            max_possible = 0.0
            
            # 1. 语义相似度（40%）- 取最佳匹配模板的分数
            semantic_scores = []
            for template in rule.get("templates", []):
                semantic_scores.append(self._calculate_semantic_similarity(user_input, template))
            
            if semantic_scores:
                best_semantic = max(semantic_scores)
                score += best_semantic * 40  # 40分权重
                max_possible += 40
            
            # 2. 关键词命中（30%）
            pattern = self.keyword_patterns.get(rule["id"])
            if pattern:
                matches = pattern.findall(user_input)
                keyword_score = min(len(matches), 3) * 10  # 最多3个关键词，每个10分
                score += keyword_score
                max_possible += 30
            
            # 3. 表述模板匹配（20%）- 完全匹配给满分
            input_lower = user_input.lower()
            for template in rule.get("templates", []):
                template_lower = template.lower()
                if input_lower == template_lower or input_lower in template_lower or template_lower in input_lower:
                    score += 20
                    max_possible += 20
                    break
            
            # 4. 矛盾覆盖度（10%）
            if contradictions:
                covered = 0
                for contradiction in contradictions:
                    if any(word in user_input.lower() for word in contradiction.lower().split()[:3]):
                        covered += 1
                score += min(covered, len(contradictions)) * (10 / max(len(contradictions), 1))
                max_possible += 10
            scores.append({
                "rule_id": rule["id"],
                "rule_name": rule["name"],
                "confidence": round(score, 2),
                "rule": rule
            })
        
        scores.sort(key=lambda x: x["confidence"], reverse=True)
        
        if scores:
            best_match = scores[0]
            confidence = best_match["confidence"]
            
            return {
                "success": confidence >= 50,
                "rule_id": best_match["rule_id"],
                "rule_name": best_match["rule_name"],
                "confidence": round(confidence, 2),
                "level": self._get_confidence_level(confidence),
                "feedback": self._generate_feedback(best_match),
                "all_scores": scores,
                "rule_details": best_match["rule"]
            }
        
        return {
            "success": False,
            "rule_id": None,
            "rule_name": None,
            "confidence": 0.0,
            "level": "direction_error",
            "feedback": "没有找到匹配的规则，请重新审视证据",
            "all_scores": [],
            "rule_details": None
        }

    def _get_confidence_level(self, confidence: float) -> str:
        if confidence >= 80:
            return "complete_correct"
        elif confidence >= 50:
            return "direction_correct"
        else:
            return "direction_error"

    def _generate_feedback(self, match: Dict) -> str:
        confidence = match["confidence"]
        if confidence >= 80:
            return f"规则确认！你发现了「{match['rule_name']}」规则。"
        elif confidence >= 50:
            return f"方向正确！但描述还不够精确，请再仔细想想「{match['rule_name']}」的具体表现。"
        else:
            return "方向错误，请重新审视证据，你遗漏了一些关键的矛盾点。"

    def get_all_rules(self) -> List[Dict]:
        """获取所有规则"""
        return self.rules

    def get_rule_by_id(self, rule_id: str) -> Optional[Dict]:
        """根据ID获取规则"""
        for rule in self.rules:
            if rule["id"] == rule_id:
                return rule
        return None

    def suggest_rules(self, user_input: str) -> List[Dict]:
        """根据用户输入推荐可能的规则"""
        results = self.match_rule(user_input)
        return results.get("all_scores", [])[:3]

# 全局实例
rule_engine = RuleDerivationEngine()

# 测试函数
def test_engine():
    """测试规则推导引擎"""
    test_cases = [
        "时间好像倒过来了",
        "钱的方向反了",
        "你刚才说的话有点奇怪",
        "他沉默了很久才说话",
        "身份好像搞混了",
        "动机反了",
        "这个证据只有我能看到",
        "一切都是反的"
    ]
    
    print("=== 规则推导引擎测试 ===")
    for case in test_cases:
        print(f"\n输入: {case}")
        result = rule_engine.match_rule(case)
        print(f"匹配结果: {result['rule_name']} (置信度: {result['confidence']}%)")
        print(f"反馈: {result['feedback']}")

if __name__ == "__main__":
    test_engine()
