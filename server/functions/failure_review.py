#!/usr/bin/env python3
"""
失败状态与复盘系统实现
支持错误指认、能量耗尽、超时放弃等失败类型
提供复盘分析、推理路径回放、遗漏提示等功能
"""

import json
from typing import List, Dict, Optional, Any
from datetime import datetime
from enum import Enum

class FailureType(Enum):
    WRONG_ACCUSATION = "wrong_accusation"      # 错误指认
    ENERGY_DEPLETED = "energy_depleted"        # 能量耗尽
    TIMEOUT = "timeout"                        # 超时放弃
    GIVE_UP = "give_up"                        # 主动放弃

class FailureHandler:
    """失败状态处理器"""
    
    def __init__(self, case_data: Dict, player_progress: Dict):
        self.case_data = case_data
        self.player_progress = player_progress
        
        # 失败响应模板
        self.failure_messages = {
            FailureType.WRONG_ACCUSATION: {
                "title": "指认被驳回",
                "message": "案件仍未结案，你的推理存在关键漏洞。",
                "icon": "❌"
            },
            FailureType.ENERGY_DEPLETED: {
                "title": "推理能量耗尽",
                "message": "你的精力已经用完了，需要休息一下。",
                "icon": "💤"
            },
            FailureType.TIMEOUT: {
                "title": "调查超时",
                "message": "时间已到，案件暂时搁置。",
                "icon": "⏰"
            },
            FailureType.GIVE_UP: {
                "title": "放弃调查",
                "message": "你选择了放弃这个案件。",
                "icon": "🏳️"
            }
        }

    def handle_failure(self, failure_type: FailureType, details: Dict = None) -> Dict[str, Any]:
        """处理失败状态"""
        details = details or {}
        template = self.failure_messages.get(failure_type, {})
        
        result = {
            "type": failure_type.value,
            "title": template.get("title", "失败"),
            "message": template.get("message", ""),
            "icon": template.get("icon", "❌"),
            "timestamp": datetime.now().timestamp(),
            "options": self._get_options(failure_type),
            "review": None
        }
        
        # 根据失败类型添加特定信息
        if failure_type == FailureType.WRONG_ACCUSATION:
            result["wrong_suspect"] = details.get("wrong_suspect", "")
            result["missed_contradictions"] = self._get_missed_contradictions()
        
        elif failure_type == FailureType.ENERGY_DEPLETED:
            result["recovery_time"] = 30  # 30分钟后自动恢复
            result["ad_available"] = True  # 可以看广告恢复
        
        elif failure_type == FailureType.TIMEOUT:
            result["can_continue"] = True  # 24小时内可续玩
            result["continue_deadline"] = datetime.now().timestamp() + 24 * 60 * 60
        
        return result

    def _get_options(self, failure_type: FailureType) -> List[Dict[str, Any]]:
        """获取失败后的选项"""
        base_options = [
            {"id": "review", "label": "查看复盘", "primary": True},
            {"id": "retry", "label": "重新挑战", "primary": False}
        ]
        
        if failure_type == FailureType.ENERGY_DEPLETED:
            return [
                {"id": "watch_ad", "label": "看广告恢复能量", "primary": True, "free": True},
                {"id": "buy_energy", "label": "购买能量", "primary": False, "price": 6},
                {"id": "wait", "label": "等待恢复（30分钟）", "primary": False, "free": True}
            ]
        
        if failure_type == FailureType.WRONG_ACCUSATION:
            return [
                {"id": "continue", "label": "继续调查", "primary": True},
                {"id": "hint", "label": "获取提示", "primary": False, "price": 3},
                {"id": "review", "label": "查看复盘", "primary": False}
            ]
        
        if failure_type == FailureType.TIMEOUT:
            return [
                {"id": "continue", "label": "继续调查", "primary": True},
                {"id": "save", "label": "保存进度", "primary": False},
                {"id": "give_up", "label": "放弃案件", "primary": False}
            ]
        
        return base_options

    def _get_missed_contradictions(self) -> List[str]:
        """获取遗漏的矛盾点"""
        all_contradictions = self.case_data.get("contradictions", [])
        discovered = self.player_progress.get("discovered_contradictions", [])
        
        missed = [c for c in all_contradictions if c not in discovered]
        return missed[:3]  # 最多返回3个

class ReviewSystem:
    """复盘系统"""
    
    def __init__(self, case_data: Dict, player_progress: Dict):
        self.case_data = case_data
        self.player_progress = player_progress

    def generate_review(self) -> Dict[str, Any]:
        """生成复盘报告"""
        return {
            "case_name": self.case_data.get("name", ""),
            "correct_rule": self._reveal_correct_rule(),
            "correct_killer": self._reveal_correct_killer(),
            "path_analysis": self._analyze_reasoning_path(),
            "missed_points": self._get_missed_points(),
            "close_moments": self._find_close_moments(),
            "statistics": self._calculate_statistics(),
            "improvement_tips": self._generate_tips(),
            "share_card": self._generate_share_card()
        }

    def _reveal_correct_rule(self) -> Dict[str, Any]:
        """揭示正确规则"""
        rule_ids = self.case_data.get("rules", [])
        rules_info = []
        
        rule_names = {
            "rule_time_fold": "时间折叠",
            "rule_money_reverse": "金钱反向",
            "rule_mirror_testimony": "镜像证词",
            "rule_silence_law": "沉默法则",
            "rule_identity_swap": "身份置换",
            "rule_reverse_causality": "反向因果",
            "rule_evidence_ghost": "证据幽灵",
            "rule_logic_mirror": "逻辑镜"
        }
        
        rule_descriptions = {
            "rule_time_fold": "案发时间线索全部反向，需要倒过来理解时间证据",
            "rule_money_reverse": "涉及金钱的线索指向无辜者，资金流向需要反转",
            "rule_mirror_testimony": "NPC回答会掺入玩家之前的假设",
            "rule_silence_law": "NPC沉默10秒后会不自觉说出真话",
            "rule_identity_swap": "受害者与嫌疑人的证据被互换",
            "rule_reverse_causality": "动机指向相反方向，因果需要倒置",
            "rule_evidence_ghost": "某条证据只有凶手才能看到",
            "rule_logic_mirror": "真相与表象完全相反，所有线索需要反向理解"
        }
        
        for rule_id in rule_ids:
            rules_info.append({
                "id": rule_id,
                "name": rule_names.get(rule_id, rule_id),
                "description": rule_descriptions.get(rule_id, "")
            })
        
        return {
            "rules": rules_info,
            "conclusion": self.case_data.get("conclusion", "")
        }

    def _reveal_correct_killer(self) -> Dict[str, Any]:
        """揭示真凶"""
        suspects = self.case_data.get("suspects", [])
        killer = None
        
        for suspect in suspects:
            if suspect.get("isKiller", False):
                killer = suspect
                break
        
        if killer:
            return {
                "name": killer.get("name", ""),
                "id": killer.get("id", ""),
                "motive": "根据证据链推理得出"
            }
        
        return {"name": "未知", "id": "", "motive": ""}

    def _analyze_reasoning_path(self) -> Dict[str, Any]:
        """分析推理路径"""
        player_path = self.player_progress.get("reasoning_path", [])
        
        # 最优路径（基于案件设计）
        optimal_path = self._get_optimal_path()
        
        # 计算路径相似度
        similarity = self._calculate_path_similarity(player_path, optimal_path)
        
        return {
            "player_path": player_path,
            "optimal_path": optimal_path,
            "similarity": round(similarity * 100, 2),
            "efficiency": "高效" if similarity > 0.7 else "一般" if similarity > 0.4 else "低效"
        }

    def _get_optimal_path(self) -> List[str]:
        """获取最优推理路径"""
        # 基于案件设计的最优路径
        return [
            "发现第一个矛盾点",
            "提出规则假设",
            "验证规则假设",
            "收集更多证据",
            "确认规则",
            "指认真凶"
        ]

    def _calculate_path_similarity(self, path1: List, path2: List) -> float:
        """计算路径相似度"""
        if not path1 or not path2:
            return 0.0
        
        set1 = set(path1)
        set2 = set(path2)
        
        intersection = len(set1 & set2)
        union = len(set1 | set2)
        
        return intersection / union if union > 0 else 0.0

    def _get_missed_points(self) -> List[Dict[str, Any]]:
        """获取遗漏的关键点"""
        all_contradictions = self.case_data.get("contradictions", [])
        discovered = self.player_progress.get("discovered_contradictions", [])
        
        missed = []
        for contradiction in all_contradictions:
            if contradiction not in discovered:
                missed.append({
                    "content": contradiction,
                    "importance": "高" if contradiction in all_contradictions[:2] else "中"
                })
        
        return missed

    def _find_close_moments(self) -> List[Dict[str, Any]]:
        """找到差点成功的时刻"""
        close_moments = []
        
        # 检查规则发现尝试
        rule_attempts = self.player_progress.get("rule_attempts", [])
        for attempt in rule_attempts:
            if attempt.get("confidence", 0) >= 50 and not attempt.get("success", False):
                close_moments.append({
                    "type": "rule_discovery",
                    "description": f"规则假设「{attempt.get('content', '')}」方向正确，但描述不够精确",
                    "confidence": attempt.get("confidence", 0)
                })
        
        return close_moments[:3]  # 最多返回3个

    def _calculate_statistics(self) -> Dict[str, Any]:
        """计算统计数据"""
        return {
            "time_spent_minutes": self.player_progress.get("time_spent_minutes", 0),
            "clues_discovered": len(self.player_progress.get("examined_evidence", [])),
            "total_clues": len(self.case_data.get("evidence", [])),
            "npcs_interviewed": len(self.player_progress.get("visited_npcs", [])),
            "total_npcs": len(self.case_data.get("npcs", [])),
            "rule_attempts": len(self.player_progress.get("rule_attempts", [])),
            "hypotheses_made": len(self.player_progress.get("hypotheses", []))
        }

    def _generate_tips(self) -> List[str]:
        """生成改进建议"""
        tips = []
        
        stats = self._calculate_statistics()
        
        if stats["clues_discovered"] < stats["total_clues"] * 0.5:
            tips.append("建议更全面地收集证据，很多关键线索被遗漏了")
        
        if stats["rule_attempts"] < 2:
            tips.append("多尝试提出规则假设，即使错误也能获得反馈")
        
        if stats["npcs_interviewed"] < stats["total_npcs"]:
            tips.append("与更多NPC交流，他们的行为可能暴露规则")
        
        if not tips:
            tips.append("你的推理已经很接近真相了，继续加油！")
        
        return tips

    def _generate_share_card(self) -> Dict[str, Any]:
        """生成分享卡片数据"""
        return {
            "case_name": self.case_data.get("name", ""),
            "time_spent": self.player_progress.get("time_spent_minutes", 0),
            "clues_found": len(self.player_progress.get("examined_evidence", [])),
            "result": "未破解",
            "message": "这局的规则，是AI定的。下次一定能发现！"
        }

# 测试函数
def test_failure_and_review():
    """测试失败和复盘系统"""
    case_data = {
        "name": "逻辑异变",
        "rules": ["rule_time_fold"],
        "suspects": [
            {"id": "npc_wang", "name": "王五", "isKiller": True}
        ],
        "evidence": [{"id": "clue_001"}, {"id": "clue_002"}, {"id": "clue_003"}],
        "npcs": [{"id": "npc_zhang"}, {"id": "npc_li"}, {"id": "npc_wang"}],
        "contradictions": [
            "监控显示张三8:30进入办公室，但他说8点就下班了",
            "王五说7:30送咖啡，但死亡时间是9点"
        ],
        "conclusion": "时间折叠规则导致所有时间线索反向"
    }
    
    player_progress = {
        "discovered_contradictions": ["监控显示张三8:30进入办公室，但他说8点就下班了"],
        "examined_evidence": ["clue_001", "clue_002"],
        "visited_npcs": ["npc_zhang"],
        "rule_attempts": [
            {"content": "时间好像反了", "confidence": 60, "success": False}
        ],
        "hypotheses": [],
        "time_spent_minutes": 12,
        "reasoning_path": ["发现第一个矛盾点", "提出规则假设"]
    }
    
    print("=== 失败状态测试 ===")
    
    # 测试失败处理
    handler = FailureHandler(case_data, player_progress)
    failure = handler.handle_failure(FailureType.WRONG_ACCUSATION, {"wrong_suspect": "张三"})
    
    print(f"\n失败类型: {failure['title']}")
    print(f"消息: {failure['message']}")
    print(f"选项: {[o['label'] for o in failure['options']]}")
    print(f"遗漏矛盾: {failure.get('missed_contradictions', [])}")
    
    # 测试复盘
    print("\n=== 复盘系统测试 ===")
    
    review_system = ReviewSystem(case_data, player_progress)
    review = review_system.generate_review()
    
    print(f"\n正确规则: {[r['name'] for r in review['correct_rule']['rules']]}")
    print(f"真凶: {review['correct_killer']['name']}")
    print(f"推理效率: {review['path_analysis']['efficiency']}")
    print(f"遗漏点: {[m['content'] for m in review['missed_points']]}")
    print(f"差点成功: {[c['description'] for c in review['close_moments']]}")
    print(f"建议: {review['improvement_tips']}")

if __name__ == "__main__":
    test_failure_and_review()
