#!/usr/bin/env python3
"""
三入口非线性调查结构实现
支持搜证、问话、查监控三种调查入口
每种入口发现的核心线索相同，但顺序和附带线索不同
"""

import json
from typing import List, Dict, Optional, Any
from enum import Enum

class EntryPoint(Enum):
    INVESTIGATION = "investigation"      # 搜证（现场）
    INTERROGATION = "interrogation"      # 问话（人物）
    SURVEILLANCE = "surveillance"        # 查监控（视频）

class InvestigationResult:
    """调查结果"""
    def __init__(self, entry_point: EntryPoint, clues: List[Dict], npcs: List[str], time_cost: int):
        self.entry_point = entry_point
        self.clues = clues
        self.npcs = npcs
        self.time_cost = time_cost  # 时间消耗（分钟）

class NonLinearInvestigation:
    """非线性调查系统"""
    
    def __init__(self, case_data: Dict):
        self.case_data = case_data
        self.entry_points = case_data.get("entryPoints", [])
        self.all_evidence = case_data.get("evidence", [])
        self.all_npcs = case_data.get("npcs", [])
        
        # 调查进度追踪
        self.investigated_points: List[EntryPoint] = []
        self.discovered_clues: List[str] = []
        self.interviewed_npcs: List[str] = []
        self.total_time_spent = 0
        
        # 入口配置
        self.entry_config = self._build_entry_config()

    def _build_entry_config(self) -> Dict[str, Dict]:
        """构建入口配置"""
        return {
            "investigation": {
                "name": "搜证（现场）",
                "description": "进入案发现场，发现物证",
                "priority_clues": ["physical", "documentary"],
                "time_cost": 3,
                "hint": "现场调查可以发现物理证据和文件证据"
            },
            "interrogation": {
                "name": "问话（人物）",
                "description": "直接进入NPC访谈",
                "priority_clues": ["testimonial"],
                "time_cost": 5,
                "hint": "问话可以获得证词和人物关系信息"
            },
            "surveillance": {
                "name": "查监控（视频）",
                "description": "查看监控录像",
                "priority_clues": ["digital"],
                "time_cost": 2,
                "hint": "监控可以提供时间线和数字证据"
            }
        }

    def get_available_entries(self) -> List[Dict[str, Any]]:
        """获取可用的调查入口"""
        available = []
        for entry in self.entry_points:
            if entry not in [e.value for e in self.investigated_points]:
                config = self.entry_config.get(entry, {})
                available.append({
                    "id": entry,
                    "name": config.get("name", entry),
                    "description": config.get("description", ""),
                    "time_cost": config.get("time_cost", 3),
                    "hint": config.get("hint", ""),
                    "investigated": False
                })
        return available

    def investigate(self, entry_point: str) -> InvestigationResult:
        """执行调查"""
        entry = EntryPoint(entry_point)
        config = self.entry_config.get(entry_point, {})
        priority_types = config.get("priority_clues", [])
        time_cost = config.get("time_cost", 3)
        
        # 根据入口类型筛选线索
        discovered = []
        
        # 优先发现对应类型的线索
        for evidence in self.all_evidence:
            if evidence.get("type") in priority_types:
                if evidence.get("id") not in self.discovered_clues:
                    discovered.append(evidence)
                    self.discovered_clues.append(evidence.get("id"))
        
        # 随机发现其他线索（50%概率）
        import random
        for evidence in self.all_evidence:
            if evidence.get("id") not in self.discovered_clues:
                if random.random() > 0.5:
                    discovered.append(evidence)
                    self.discovered_clues.append(evidence.get("id"))
        
        # 获取相关NPC
        related_npcs = []
        for npc in self.all_npcs:
            npc_id = npc.get("layer1", {}).get("id", "")
            if npc_id not in self.interviewed_npcs:
                for evidence in discovered:
                    if npc_id in evidence.get("relatedNPCIds", []):
                        related_npcs.append(npc_id)
                        self.interviewed_npcs.append(npc_id)
                        break
        
        # 记录调查进度
        self.investigated_points.append(entry)
        self.total_time_spent += time_cost
        
        return InvestigationResult(entry, discovered, related_npcs, time_cost)

    def get_progress(self) -> Dict[str, Any]:
        """获取调查进度"""
        total_evidence = len(self.all_evidence)
        discovered_count = len(self.discovered_clues)
        total_npcs = len(self.all_npcs)
        interviewed_count = len(self.interviewed_npcs)
        
        return {
            "investigated_entries": [e.value for e in self.investigated_points],
            "remaining_entries": self.get_available_entries(),
            "discovered_clues": self.discovered_clues,
            "discovered_clues_count": discovered_count,
            "total_clues": total_evidence,
            "clues_percentage": round((discovered_count / total_evidence) * 100, 2) if total_evidence > 0 else 0,
            "interviewed_npcs": self.interviewed_npcs,
            "interviewed_npcs_count": interviewed_count,
            "total_npcs": total_npcs,
            "npcs_percentage": round((interviewed_count / total_npcs) * 100, 2) if total_npcs > 0 else 0,
            "total_time_spent": self.total_time_spent,
            "is_complete": len(self.investigated_points) >= len(self.entry_points)
        }

    def suggest_next_step(self) -> Dict[str, Any]:
        """建议下一步行动"""
        available = self.get_available_entries()
        
        if not available:
            return {
                "action": "complete",
                "message": "所有调查入口已完成，可以开始推理了"
            }
        
        # 根据已发现的线索类型建议下一步
        discovered_types = set()
        for clue_id in self.discovered_clues:
            for evidence in self.all_evidence:
                if evidence.get("id") == clue_id:
                    discovered_types.add(evidence.get("type"))
        
        # 建议发现未覆盖类型的入口
        for entry in available:
            entry_types = set(self.entry_config.get(entry["id"], {}).get("priority_clues", []))
            if not entry_types.issubset(discovered_types):
                return {
                    "action": "investigate",
                    "entry_id": entry["id"],
                    "message": f"建议进行「{entry['name']}」以发现{entry_types - discovered_types}类型证据"
                }
        
        # 默认建议第一个可用入口
        return {
            "action": "investigate",
            "entry_id": available[0]["id"],
            "message": f"建议进行「{available[0]['name']}」"
        }

    def get_clue_by_id(self, clue_id: str) -> Optional[Dict]:
        """根据ID获取线索"""
        for evidence in self.all_evidence:
            if evidence.get("id") == clue_id:
                return evidence
        return None

    def get_contradictions(self) -> List[str]:
        """获取已发现的矛盾点"""
        contradictions = self.case_data.get("contradictions", [])
        
        # 只返回与已发现线索相关的矛盾
        relevant_contradictions = []
        for contradiction in contradictions:
            for clue_id in self.discovered_clues:
                clue = self.get_clue_by_id(clue_id)
                if clue and clue.get("name") in contradiction:
                    relevant_contradictions.append(contradiction)
                    break
        
        return relevant_contradictions

# 测试函数
def test_nonlinear_investigation():
    """测试非线性调查系统"""
    case_data = {
        "entryPoints": ["investigation", "interrogation", "surveillance"],
        "evidence": [
            {"id": "clue_001", "name": "死亡时间报告", "type": "documentary", "relatedNPCIds": []},
            {"id": "clue_002", "name": "保安监控记录", "type": "digital", "relatedNPCIds": ["npc_zhang"]},
            {"id": "clue_003", "name": "门禁记录", "type": "digital", "relatedNPCIds": ["npc_li"]},
            {"id": "clue_004", "name": "咖啡杯指纹", "type": "physical", "relatedNPCIds": ["npc_wang"]},
            {"id": "clue_005", "name": "员工证词记录", "type": "testimonial", "relatedNPCIds": ["npc_wang"]}
        ],
        "npcs": [
            {"layer1": {"id": "npc_zhang", "name": "张三"}},
            {"layer1": {"id": "npc_li", "name": "李四"}},
            {"layer1": {"id": "npc_wang", "name": "王五"}}
        ],
        "contradictions": [
            "监控显示张三8:30进入办公室，但他说8点就下班了",
            "王五说7:30送咖啡，但死亡时间是9点"
        ]
    }
    
    investigation = NonLinearInvestigation(case_data)
    
    print("=== 非线性调查测试 ===")
    
    # 获取可用入口
    print("\n可用调查入口:")
    for entry in investigation.get_available_entries():
        print(f"  - {entry['name']}: {entry['description']} (耗时: {entry['time_cost']}分钟)")
    
    # 执行调查
    print("\n执行搜证调查:")
    result = investigation.investigate("investigation")
    print(f"  发现线索: {[c['name'] for c in result.clues]}")
    print(f"  相关NPC: {result.npcs}")
    print(f"  耗时: {result.time_cost}分钟")
    
    # 查看进度
    print("\n调查进度:")
    progress = investigation.get_progress()
    print(f"  已调查入口: {progress['investigated_entries']}")
    print(f"  发现线索: {progress['discovered_clues_count']}/{progress['total_clues']}")
    print(f"  访问NPC: {progress['interviewed_npcs_count']}/{progress['total_npcs']}")
    
    # 建议下一步
    print("\n下一步建议:")
    suggestion = investigation.suggest_next_step()
    print(f"  {suggestion['message']}")

if __name__ == "__main__":
    test_nonlinear_investigation()
