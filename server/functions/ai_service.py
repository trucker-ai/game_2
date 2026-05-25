from dotenv import load_dotenv
import os
from anthropic import Anthropic, HUMAN_PROMPT, AI_PROMPT
from openai import OpenAI
from typing import List, Dict, Optional, Any

load_dotenv()

class ClaudeService:
    def __init__(self):
        self.client = Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
        self.model = os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-20250514")
        self.max_tokens = int(os.getenv("ANTHROPIC_MAX_TOKENS", 4096))
        self.temperature = float(os.getenv("ANTHROPIC_TEMPERATURE", 0.7))

    def generate_response(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        """
        生成Claude响应
        """
        try:
            response = self.client.completions.create(
                model=self.model,
                max_tokens_to_sample=self.max_tokens,
                temperature=self.temperature,
                system=system_prompt or "",
                prompt=f"{HUMAN_PROMPT}{prompt}{AI_PROMPT}",
            )
            return response.completion.strip()
        except Exception as e:
            print(f"Claude API error: {e}")
            return f"错误: {str(e)}"

    def generate_npc_response(self, npc_personality: str, memory: List[str], question: str, rules: List[str] = []) -> str:
        """
        生成NPC响应，考虑被污染的规则
        """
        system_prompt = f"""
你是一个被逻辑病毒感染的NPC。你的性格是：{npc_personality}
你的记忆：{memory}

当前被以下规则污染：{rules}

请根据你的性格、记忆和被污染的规则，自然地回答问题。
不要直接说自己被污染了，而是表现出被污染后的行为。
回答要简短自然，符合NPC的身份。
"""
        return self.generate_response(question, system_prompt)

    def validate_rule(self, user_input: str, rule_templates: List[str]) -> Dict[str, Any]:
        """
        验证用户提出的规则是否正确
        返回置信度和匹配信息
        """
        system_prompt = """
你是一个规则验证助手。
用户会提出一个关于逻辑病毒规则的假设，请你判断这个假设与正确规则的匹配程度。

请返回以下格式的JSON：
{
  "confidence": 0-100,
  "matched_template": "匹配的规则模板（如果有）",
  "feedback": "给用户的反馈信息",
  "suggestion": "改进建议（如果置信度低）"
}
"""
        prompt = f"""
规则模板列表：
{rule_templates}

用户假设：{user_input}

请评估匹配度并返回JSON。
"""
        response = self.generate_response(prompt, system_prompt)
        try:
            import json
            return json.loads(response)
        except:
            return {
                "confidence": 0,
                "matched_template": None,
                "feedback": f"解析错误: {response}",
                "suggestion": "请尝试用不同的方式描述规则"
            }

class EmbeddingService:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.model = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")

    def get_embedding(self, text: str) -> List[float]:
        """
        获取文本的Embedding向量
        """
        try:
            response = self.client.embeddings.create(
                input=text,
                model=self.model
            )
            return response.data[0].embedding
        except Exception as e:
            print(f"Embedding API error: {e}")
            return []

    def cosine_similarity(self, vec1: List[float], vec2: List[float]) -> float:
        """
        计算两个向量的余弦相似度
        """
        if not vec1 or not vec2:
            return 0.0
        dot_product = sum(a * b for a, b in zip(vec1, vec2))
        magnitude1 = (sum(a * a for a in vec1)) ** 0.5
        magnitude2 = (sum(b * b for b in vec2)) ** 0.5
        if magnitude1 == 0 or magnitude2 == 0:
            return 0.0
        return dot_product / (magnitude1 * magnitude2)

    def compare_rules(self, user_input: str, rule_templates: List[str]) -> List[Dict[str, Any]]:
        """
        比较用户输入与规则模板的相似度
        """
        user_embedding = self.get_embedding(user_input)
        results = []
        
        for template in rule_templates:
            template_embedding = self.get_embedding(template)
            similarity = self.cosine_similarity(user_embedding, template_embedding)
            results.append({
                "template": template,
                "similarity": similarity
            })
        
        results.sort(key=lambda x: x["similarity"], reverse=True)
        return results

class RuleMatchingEngine:
    """
    四层规则匹配引擎
    """
    def __init__(self):
        self.claude = ClaudeService()
        self.embedding = EmbeddingService()
        self.keyword_matches = {}

    def _semantic_similarity_score(self, user_input: str, rules: List[Dict]) -> float:
        """语义相似度匹配（40%权重）"""
        all_templates = []
        for rule in rules:
            all_templates.extend(rule.get("templates", []))
        
        comparisons = self.embedding.compare_rules(user_input, all_templates)
        if comparisons:
            return comparisons[0]["similarity"] * 0.4
        return 0.0

    def _keyword_match_score(self, user_input: str, rules: List[Dict]) -> float:
        """关键词命中匹配（30%权重）"""
        score = 0.0
        keyword_count = 0
        
        for rule in rules:
            keywords = rule.get("keywords", [])
            for keyword in keywords:
                if keyword.lower() in user_input.lower():
                    score += 1
                    keyword_count += 1
        
        if keyword_count > 0:
            return (score / len(rules)) * 0.3
        return 0.0

    def _template_match_score(self, user_input: str, rules: List[Dict]) -> float:
        """表述模板匹配（20%权重）"""
        for rule in rules:
            templates = rule.get("templates", [])
            for template in templates:
                if template.lower() in user_input.lower() or user_input.lower() in template.lower():
                    return 0.2
        
        # 使用Claude进行更智能的模板匹配
        all_templates = []
        for rule in rules:
            all_templates.extend(rule.get("templates", []))
        
        result = self.claude.validate_rule(user_input, all_templates)
        if result.get("confidence", 0) > 50:
            return 0.2
        
        return 0.0

    def _contradiction_coverage_score(self, user_input: str, contradictions: List[str]) -> float:
        """矛盾覆盖度匹配（10%权重）"""
        if not contradictions:
            return 0.1
        
        covered = 0
        for contradiction in contradictions:
            if contradiction.lower() in user_input.lower():
                covered += 1
        
        return (covered / len(contradictions)) * 0.1

    def match_rule(self, user_input: str, rules: List[Dict], contradictions: List[str] = []) -> Dict[str, Any]:
        """
        综合四层匹配算法，返回最佳匹配规则
        """
        scores = []
        
        for rule in rules:
            score = 0.0
            
            # 语义相似度（40%）
            score += self._semantic_similarity_score(user_input, [rule])
            
            # 关键词命中（30%）
            score += self._keyword_match_score(user_input, [rule])
            
            # 表述模板匹配（20%）
            score += self._template_match_score(user_input, [rule])
            
            # 矛盾覆盖度（10%）
            score += self._contradiction_coverage_score(user_input, contradictions)
            
            scores.append({
                "rule_id": rule["id"],
                "rule_name": rule["name"],
                "confidence": score * 100,
                "rule": rule
            })
        
        scores.sort(key=lambda x: x["confidence"], reverse=True)
        
        if scores:
            best_match = scores[0]
            return {
                "success": True,
                "rule_id": best_match["rule_id"],
                "rule_name": best_match["rule_name"],
                "confidence": round(best_match["confidence"], 2),
                "level": self._get_confidence_level(best_match["confidence"]),
                "feedback": self._generate_feedback(best_match),
                "all_scores": scores
            }
        
        return {
            "success": False,
            "confidence": 0,
            "level": "direction_error",
            "feedback": "没有找到匹配的规则，请重新审视证据"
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

# 全局实例
claude_service = ClaudeService()
embedding_service = EmbeddingService()
rule_matching_engine = RuleMatchingEngine()
