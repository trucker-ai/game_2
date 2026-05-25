#!/usr/bin/env python3
"""
NPC三层架构实现
Layer 1: 静态骨架 - 预生成，零运行时成本
Layer 2: 动态对话 - 按问题类型调用AI，有缓存
Layer 3: 行为表现 - 规则驱动，无LLM调用
"""

import json
from typing import List, Dict, Optional, Any

class NPCMemory:
    def __init__(self, id: str, content: str, timestamp: int, related_evidence_id: Optional[str] = None):
        self.id = id
        self.content = content
        self.timestamp = timestamp
        self.related_evidence_id = related_evidence_id

class NPCLayer1:
    """静态骨架 - 预生成，零运行时成本"""
    def __init__(self, npc_id: str, name: str, role: str, core_memory: str, 
                 personality: str, speech_style: str, background: str):
        self.id = npc_id
        self.name = name
        self.role = role  # victim, suspect, witness
        self.core_memory = core_memory
        self.personality = personality
        self.speech_style = speech_style
        self.background = background

class NPCLayer2:
    """动态对话 - 按问题类型调用AI，有缓存"""
    def __init__(self):
        self.response_variants: Dict[str, List[str]] = {}  # 问题类型 -> 回答变体
        self.cache: Dict[str, str] = {}  # 问题 -> 回答缓存
        self.question_type_classifier = self._build_classifier()

    def _build_classifier(self) -> Dict[str, List[str]]:
        """构建问题类型分类器"""
        return {
            "identity": ["是谁", "什么人", "身份", "名字", "你是"],
            "whereabouts": ["在哪", "去哪里", "位置", "当时", "案发时"],
            "relationship": ["关系", "认识", "朋友", "家人", "同事"],
            "motive": ["为什么", "动机", "原因", "目的", "想要"],
            "opportunity": ["机会", "可能", "有没有", "能否"],
            "evidence": ["证据", "东西", "物品", "发现", "看到"],
            "general": ["吗", "呢", "吧", "哦", "啊"]
        }

    def classify_question(self, question: str) -> str:
        """分类问题类型"""
        for q_type, keywords in self.question_type_classifier.items():
            for keyword in keywords:
                if keyword in question:
                    return q_type
        return "general"

    def get_cached_response(self, question: str) -> Optional[str]:
        """获取缓存的回答"""
        return self.cache.get(question)

    def cache_response(self, question: str, response: str):
        """缓存回答"""
        self.cache[question] = response

class NPCLayer3:
    """行为表现 - 规则驱动，无LLM调用"""
    def __init__(self):
        self.polluted_behaviors: Dict[str, str] = {}  # 规则ID -> 行为描述
        self.silence_threshold = 10  # 沉默阈值（秒）
        self.current_behavior = "normal"
        self.silence_timer = 0

    def apply_rules(self, rule_ids: List[str]):
        """应用被污染的规则"""
        behavior_mapping = {
            "rule_time_fold": "颠倒时间描述",
            "rule_money_reverse": "颠倒金钱流向描述",
            "rule_mirror_testimony": "镜像玩家假设",
            "rule_silence_law": "沉默后说真话",
            "rule_identity_swap": "混淆身份描述",
            "rule_reverse_causality": "颠倒因果关系",
            "rule_evidence_ghost": "提到不存在的证据",
            "rule_logic_mirror": "所有回答反向"
        }
        
        self.polluted_behaviors = {
            rule_id: behavior_mapping.get(rule_id, "异常行为")
            for rule_id in rule_ids
        }
        
        if "rule_silence_law" in rule_ids:
            self.current_behavior = "silent"
            self.silence_timer = 0
        else:
            self.current_behavior = "normal"

    def update_silence(self, delta_time: float):
        """更新沉默计时器"""
        if self.current_behavior == "silent":
            self.silence_timer += delta_time
            if self.silence_timer >= self.silence_threshold:
                self.current_behavior = "revealing"  # 开始泄露真相

    def get_behavior_modifier(self) -> str:
        """获取行为修饰符"""
        if self.current_behavior == "silent":
            return "（沉默中...）"
        elif self.current_behavior == "revealing":
            return "（小声）"
        return ""

class NPC:
    """完整的NPC实体"""
    def __init__(self, layer1: NPCLayer1):
        self.layer1 = layer1
        self.layer2 = NPCLayer2()
        self.layer3 = NPCLayer3()
        self.memories: List[NPCMemory] = []
        self.question_count = 0  # 已回答问题数（用于限流）
        self.max_questions = 5  # 每局最多回答次数

    def add_memory(self, content: str, timestamp: int, related_evidence_id: Optional[str] = None):
        """添加记忆"""
        memory_id = f"mem_{len(self.memories) + 1}"
        self.memories.append(NPCMemory(memory_id, content, timestamp, related_evidence_id))

    def can_answer(self) -> bool:
        """检查是否可以回答（限流检查）"""
        return self.question_count < self.max_questions

    def generate_response(self, question: str, rules: List[str] = None) -> Dict[str, Any]:
        """
        生成NPC响应
        综合三层架构生成最终回答
        """
        rules = rules or []
        
        # 更新行为状态
        self.layer3.apply_rules(rules)
        
        # 检查沉默法则
        if self.layer3.current_behavior == "silent" and self.layer3.silence_timer < self.layer3.silence_threshold:
            self.question_count += 1
            return {
                "npc_id": self.layer1.id,
                "response": "...",
                "behavior": "silent",
                "is_revealing": False,
                "hint": "NPC正在沉默中..."
            }
        
        # 检查缓存
        cached = self.layer2.get_cached_response(question)
        if cached:
            self.question_count += 1
            return {
                "npc_id": self.layer1.id,
                "response": self._apply_behavior_modifier(cached),
                "behavior": self.layer3.current_behavior,
                "is_revealing": self.layer3.current_behavior == "revealing",
                "hint": None
            }
        
        # 分类问题类型
        q_type = self.layer2.classify_question(question)
        
        # 根据规则污染生成响应
        response = self._generate_polluted_response(question, q_type, rules)
        
        # 缓存响应
        self.layer2.cache_response(question, response)
        
        self.question_count += 1
        
        return {
            "npc_id": self.layer1.id,
            "response": self._apply_behavior_modifier(response),
            "behavior": self.layer3.current_behavior,
            "is_revealing": self.layer3.current_behavior == "revealing",
            "hint": self._generate_hint(rules)
        }

    def _generate_polluted_response(self, question: str, q_type: str, rules: List[str]) -> str:
        """生成被污染的响应"""
        base_response = self._get_base_response(q_type)
        
        # 应用规则污染
        if "rule_mirror_testimony" in rules:
            # 镜像证词：掺入玩家假设
            base_response = f"{question}... 嗯，你说的有道理。{base_response}"
        
        if "rule_reverse_causality" in rules:
            # 反向因果：颠倒因果
            base_response = f"因为{base_response.split('因为')[-1]}，所以{base_response.split('所以')[0] if '所以' in base_response else '事情发生了'}"
        
        if "rule_identity_swap" in rules:
            # 身份置换：混淆人称
            base_response = base_response.replace("我", "他").replace("他", "我").replace("自己", "别人")
        
        if "rule_time_fold" in rules:
            # 时间折叠：颠倒时间描述
            time_words = ["之前", "之后", "现在", "当时", "昨天", "明天"]
            reverse_map = {"之前": "之后", "之后": "之前", "现在": "当时", "当时": "现在", "昨天": "明天", "明天": "昨天"}
            for word, reverse in reverse_map.items():
                base_response = base_response.replace(word, f"【{reverse}】")
        
        if "rule_money_reverse" in rules:
            # 金钱反向：颠倒金钱流向
            money_words = ["给", "拿", "借", "还", "付", "收"]
            for word in money_words:
                base_response = base_response.replace(word, f"【{word}】")
        
        return base_response

    def _get_base_response(self, q_type: str) -> str:
        """根据问题类型生成基础响应"""
        responses = {
            "identity": f"我是{self.layer1.name}，{self.layer1.role}。",
            "whereabouts": f"案发时我在自己的房间里。",
            "relationship": f"我和受害者是普通朋友关系。",
            "motive": f"我没有理由伤害任何人。",
            "opportunity": f"我当时有不在场证明。",
            "evidence": f"我什么都没看到。",
            "general": f"这个问题我不太清楚。"
        }
        return responses.get(q_type, "我不知道。")

    def _apply_behavior_modifier(self, response: str) -> str:
        """应用行为修饰符"""
        modifier = self.layer3.get_behavior_modifier()
        if modifier:
            return f"{modifier}{response}"
        return response

    def _generate_hint(self, rules: List[str]) -> Optional[str]:
        """生成提示信息"""
        if "rule_silence_law" in rules and self.layer3.current_behavior == "revealing":
            return "注意：NPC开始说出真话了！"
        return None

    def to_dict(self) -> Dict[str, Any]:
        """转换为字典格式"""
        return {
            "id": self.layer1.id,
            "name": self.layer1.name,
            "role": self.layer1.role,
            "personality": self.layer1.personality,
            "speech_style": self.layer1.speech_style,
            "question_count": self.question_count,
            "max_questions": self.max_questions,
            "behavior": self.layer3.current_behavior,
            "memories": [{"id": m.id, "content": m.content} for m in self.memories]
        }

# NPC工厂类
class NPCFactory:
    """NPC创建工厂"""
    
    def create_suspect(self, npc_id: str, name: str, personality: str) -> NPC:
        """创建嫌疑人NPC"""
        layer1 = NPCLayer1(
            npc_id=npc_id,
            name=name,
            role="suspect",
            core_memory="我不是凶手",
            personality=personality,
            speech_style="谨慎回答，避免暴露",
            background=f"{name}是案件的嫌疑人之一"
        )
        npc = NPC(layer1)
        npc.add_memory("我和受害者认识", 1)
        npc.add_memory("案发时我在家", 2)
        return npc

    def create_witness(self, npc_id: str, name: str, personality: str) -> NPC:
        """创建证人NPC"""
        layer1 = NPCLayer1(
            npc_id=npc_id,
            name=name,
            role="witness",
            core_memory="我看到了一些事情",
            personality=personality,
            speech_style="紧张但诚实",
            background=f"{name}是案件的目击者"
        )
        npc = NPC(layer1)
        npc.add_memory("我看到有人进入房间", 1)
        npc.add_memory("那个人穿着黑色衣服", 2)
        return npc

    def create_victim(self, npc_id: str, name: str) -> NPC:
        """创建受害者NPC"""
        layer1 = NPCLayer1(
            npc_id=npc_id,
            name=name,
            role="victim",
            core_memory="我被人杀害了",
            personality="无法说话",
            speech_style="沉默",
            background=f"{name}是本案的受害者"
        )
        npc = NPC(layer1)
        npc.max_questions = 0  # 受害者无法回答问题
        return npc

# 测试函数
def test_npc():
    """测试NPC系统"""
    factory = NPCFactory()
    
    # 创建NPC
    suspect = factory.create_suspect("npc_001", "张三", "冷静、逻辑性强")
    witness = factory.create_witness("npc_002", "李四", "胆小、紧张")
    
    print("=== NPC测试 ===")
    
    # 测试正常响应
    print("\n【正常对话】")
    response = suspect.generate_response("案发时你在哪里？")
    print(f"张三: {response['response']}")
    
    # 测试被污染的响应
    print("\n【被沉默法则污染】")
    response = witness.generate_response("你看到了什么？", ["rule_silence_law"])
    print(f"李四: {response['response']}")
    
    # 测试镜像证词
    print("\n【被镜像证词污染】")
    response = suspect.generate_response("是不是你杀了人？", ["rule_mirror_testimony"])
    print(f"张三: {response['response']}")
    
    # 测试身份置换
    print("\n【被身份置换污染】")
    response = suspect.generate_response("你和受害者是什么关系？", ["rule_identity_swap"])
    print(f"张三: {response['response']}")

if __name__ == "__main__":
    test_npc()
