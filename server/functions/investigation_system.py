#!/usr/bin/env python3
"""
非线性调查结构实现
支持三个调查入口：搜证、问话、查监控
"""

import json
from typing import List, Dict, Optional, Any, Union

class InvestigationEntry:
    """调查入口"""
    
    TYPE_INVESTIGATION = "investigation"  # 搜证（现场）
    TYPE_INTERROGATION = "interrogation"  # 问话（人物）
    TYPE_SURVEILLANCE = "surveillance"   # 查监控（视频）
    
    def __init__(self, entry_type: str, name: str, description: str, 
                 available_clues: List[str] = None, required_energy: int = 2):
        self.type = entry_type
        self.name = name
        self.description = description
        self.available_clues = available_clues or []
        self.required_energy = required_energy
        self.unlocked = True
        self.visited = False
        self.discovered_clues: List[str] = []

class InvestigationSystem:
    """非线性调查系统"""
    
    def __init__(self):
        self.entries: Dict[str, InvestigationEntry] = {}
        self.current_entry = None
        self.visited_entries: List[str] = []
        self.discovered_all_clues = False
    
    def add_entry(self, entry_type: str, name: str, description: str, 
                  available_clues: List[str] = None, required_energy: int = 2):
        """添加调查入口"""
        entry = InvestigationEntry(entry_type, name, description, available_clues, required_energy)
        self.entries[entry_type] = entry
        return entry
    
    def unlock_entry(self, entry_type: str):
        """解锁调查入口"""
        if entry_type in self.entries:
            self.entries[entry_type].unlocked = True
    
    def lock_entry(self, entry_type: str):
        """锁定调查入口"""
        if entry_type in self.entries:
            self.entries[entry_type].unlocked = False
    
    def enter(self, entry_type: str) -> Dict[str, Any]:
        """进入调查入口"""
        if entry_type not in self.entries:
            return {"success": False, "message": "入口不存在"}
        
        entry = self.entries[entry_type]
        
        if not entry.unlocked:
            return {"success": False, "message": "入口未解锁"}
        
        if entry.visited:
            return {"success": False, "message": "已访问过此入口"}
        
        entry.visited = True
        self.visited_entries.append(entry_type)
        self.current_entry = entry_type
        
        # 随机选择部分线索（模拟非线性）
        import random
        num_clues_to_discover = min(2, len(entry.available_clues))
        discovered = random.sample(entry.available_clues, num_clues_to_discover)
        entry.discovered_clues.extend(discovered)
        
        # 检查是否发现了所有线索
        all_clues = set()
        for e in self.entries.values():
            all_clues.update(e.available_clues)
        
        discovered_all = all_clues == {c for e in self.entries.values() for c in e.discovered_clues}
        self.discovered_all_clues = discovered_all
        
        return {
            "success": True,
            "entry_type": entry_type,
            "entry_name": entry.name,
            "description": entry.description,
            "discovered_clues": discovered,
            "remaining_entries": self.get_remaining_entries(),
            "discovered_all_clues": discovered_all
        }
    
    def get_remaining_entries(self) -> List[str]:
        """获取未访问的入口"""
        return [entry_type for entry_type, entry in self.entries.items() 
                if entry.unlocked and not entry.visited]
    
    def get_entry_status(self, entry_type: str) -> Optional[Dict[str, Any]]:
        """获取入口状态"""
        entry = self.entries.get(entry_type)
        if entry:
            return {
                "type": entry.type,
                "name": entry.name,
                "description": entry.description,
                "unlocked": entry.unlocked,
                "visited": entry.visited,
                "discovered_clues": entry.discovered_clues,
                "available_clues": entry.available_clues,
                "required_energy": entry.required_energy
            }
        return None
    
    def get_all_entries(self) -> List[Dict[str, Any]]:
        """获取所有入口状态"""
        return [self.get_entry_status(entry_type) for entry_type in self.entries]
    
    def is_complete(self) -> bool:
        """检查调查是否完成"""
        return self.discovered_all_clues or len(self.get_remaining_entries()) == 0
    
    def reset(self):
        """重置调查状态"""
        for entry in self.entries.values():
            entry.visited = False
            entry.discovered_clues = []
        self.current_entry = None
        self.visited_entries = []
        self.discovered_all_clues = False

def create_default_investigation(case_clues: List[Dict]) -> InvestigationSystem:
    """根据案件线索创建默认调查系统"""
    system = InvestigationSystem()
    
    # 分配线索到不同入口
    investigation_clues = []
    interrogation_clues = []
    surveillance_clues = []
    
    for i, clue in enumerate(case_clues):
        clue_id = clue["id"]
        clue_type = clue.get("type", "physical")
        
        if clue_type in ["physical", "documentary"]:
            investigation_clues.append(clue_id)
        elif clue_type == "testimonial":
            interrogation_clues.append(clue_id)
        elif clue_type == "digital":
            surveillance_clues.append(clue_id)
        else:
            # 默认分配到搜证
            investigation_clues.append(clue_id)
    
    # 创建三个入口
    system.add_entry(
        InvestigationEntry.TYPE_INVESTIGATION,
        "案发现场",
        "进入案发现场，仔细搜索物证和痕迹",
        investigation_clues,
        2
    )
    
    system.add_entry(
        InvestigationEntry.TYPE_INTERROGATION,
        "人物访谈",
        "与嫌疑人进行对话，获取证词",
        interrogation_clues,
        3
    )
    
    system.add_entry(
        InvestigationEntry.TYPE_SURVEILLANCE,
        "监控室",
        "查看监控录像，寻找行为证据",
        surveillance_clues,
        2
    )
    
    return system

# 测试函数
def test_investigation_system():
    """测试调查系统"""
    # 模拟案件线索
    mock_clues = [
        {"id": "clue_001", "type": "documentary", "name": "死亡报告"},
        {"id": "clue_002", "type": "digital", "name": "监控记录"},
        {"id": "clue_003", "type": "physical", "name": "指纹"},
        {"id": "clue_004", "type": "testimonial", "name": "证词"},
        {"id": "clue_005", "type": "physical", "name": "凶器"}
    ]
    
    system = create_default_investigation(mock_clues)
    
    print("=== 非线性调查系统测试 ===")
    
    # 查看所有入口
    entries = system.get_all_entries()
    print("\n调查入口:")
    for entry in entries:
        print(f"  - {entry['name']} ({entry['type']}): {len(entry['available_clues'])}条线索")
    
    # 进入第一个入口
    result = system.enter(InvestigationEntry.TYPE_INVESTIGATION)
    print(f"\n进入案发现场: {result}")
    
    # 进入第二个入口
    result = system.enter(InvestigationEntry.TYPE_INTERROGATION)
    print(f"\n进入人物访谈: {result}")
    
    # 检查完成状态
    print(f"\n调查完成: {system.is_complete()}")
    print(f"剩余入口: {system.get_remaining_entries()}")

if __name__ == "__main__":
    test_investigation_system()
