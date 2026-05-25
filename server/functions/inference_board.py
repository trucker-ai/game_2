#!/usr/bin/env python3
"""
推理板工具实现
支持线索收集、假设管理、规则发现、推理连接
"""

import json
from typing import List, Dict, Optional, Any, Union
from datetime import datetime

class InferenceBoardItem:
    """推理板上的单个项目"""
    def __init__(self, item_id: str, item_type: str, content: str, 
                 position: Dict[str, float] = None, color: str = "#333"):
        self.id = item_id
        self.type = item_type  # clue, connection, question, rule, hypothesis
        self.content = content
        self.position = position or {"x": 0, "y": 0}
        self.color = color
        self.connections: List[str] = []  # 关联的item ID
        self.created_at = datetime.now().timestamp()
        self.verified = False
        self.confidence = 0.0  # 置信度 0-100

    def add_connection(self, item_id: str):
        """添加连接"""
        if item_id not in self.connections:
            self.connections.append(item_id)

    def remove_connection(self, item_id: str):
        """移除连接"""
        if item_id in self.connections:
            self.connections.remove(item_id)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "type": self.type,
            "content": self.content,
            "position": self.position,
            "color": self.color,
            "connections": self.connections,
            "created_at": self.created_at,
            "verified": self.verified,
            "confidence": self.confidence
        }

class InferenceBoard:
    """推理板核心类"""
    
    TYPE_COLORS = {
        "clue": "#3B82F6",      # 蓝色 - 线索
        "question": "#F59E0B",  # 橙色 - 问题
        "hypothesis": "#8B5CF6", # 紫色 - 假设
        "rule": "#EF4444",      # 红色 - 规则
        "connection": "#10B981" # 绿色 - 连接
    }
    
    def __init__(self):
        self.items: Dict[str, InferenceBoardItem] = {}
        self.zoom = 1.0
        self.pan_offset = {"x": 0, "y": 0}
        self.next_id = 1

    def _generate_id(self) -> str:
        """生成唯一ID"""
        item_id = f"item_{self.next_id}"
        self.next_id += 1
        return item_id

    def add_item(self, item_type: str, content: str, 
                 position: Optional[Dict[str, float]] = None) -> str:
        """添加项目到推理板"""
        color = self.TYPE_COLORS.get(item_type, "#333")
        item = InferenceBoardItem(self._generate_id(), item_type, content, position, color)
        self.items[item.id] = item
        return item.id

    def remove_item(self, item_id: str):
        """移除项目"""
        if item_id in self.items:
            # 移除与该项目的所有连接
            for other_item in self.items.values():
                other_item.remove_connection(item_id)
            del self.items[item_id]

    def update_item(self, item_id: str, updates: Dict[str, Any]):
        """更新项目"""
        if item_id in self.items:
            item = self.items[item_id]
            if "content" in updates:
                item.content = updates["content"]
            if "position" in updates:
                item.position = updates["position"]
            if "color" in updates:
                item.color = updates["color"]
            if "verified" in updates:
                item.verified = updates["verified"]
            if "confidence" in updates:
                item.confidence = updates["confidence"]

    def connect_items(self, item_id1: str, item_id2: str):
        """连接两个项目"""
        if item_id1 in self.items and item_id2 in self.items:
            self.items[item_id1].add_connection(item_id2)
            self.items[item_id2].add_connection(item_id1)

    def disconnect_items(self, item_id1: str, item_id2: str):
        """断开两个项目的连接"""
        if item_id1 in self.items and item_id2 in self.items:
            self.items[item_id1].remove_connection(item_id2)
            self.items[item_id2].remove_connection(item_id1)

    def get_item(self, item_id: str) -> Optional[InferenceBoardItem]:
        """获取项目"""
        return self.items.get(item_id)

    def get_items_by_type(self, item_type: str) -> List[InferenceBoardItem]:
        """按类型获取项目"""
        return [item for item in self.items.values() if item.type == item_type]

    def get_clues(self) -> List[InferenceBoardItem]:
        """获取所有线索"""
        return self.get_items_by_type("clue")

    def get_hypotheses(self) -> List[InferenceBoardItem]:
        """获取所有假设"""
        return self.get_items_by_type("hypothesis")

    def get_rules(self) -> List[InferenceBoardItem]:
        """获取所有发现的规则"""
        return self.get_items_by_type("rule")

    def verify_item(self, item_id: str, confidence: float = 100.0):
        """验证项目"""
        if item_id in self.items:
            self.items[item_id].verified = True
            self.items[item_id].confidence = confidence

    def suggest_connections(self) -> List[Dict[str, Any]]:
        """
        自动建议可能的连接
        基于内容相似度推荐应该连接的项目
        """
        suggestions = []
        items_list = list(self.items.values())
        
        for i, item1 in enumerate(items_list):
            for j, item2 in enumerate(items_list[i+1:], i+1):
                if item1.id == item2.id:
                    continue
                
                # 检查是否已连接
                if item2.id in item1.connections:
                    continue
                
                # 基于内容相似度判断是否应该连接
                similarity = self._calculate_similarity(item1.content, item2.content)
                if similarity > 0.3:
                    suggestions.append({
                        "item1_id": item1.id,
                        "item1_content": item1.content,
                        "item1_type": item1.type,
                        "item2_id": item2.id,
                        "item2_content": item2.content,
                        "item2_type": item2.type,
                        "similarity": round(similarity, 2)
                    })
        
        # 按相似度排序
        suggestions.sort(key=lambda x: x["similarity"], reverse=True)
        return suggestions[:10]  # 返回前10个建议

    def _calculate_similarity(self, text1: str, text2: str) -> float:
        """计算文本相似度（简化版）"""
        words1 = set(text1.lower().replace("?", "").replace("！", "").replace("。", "").split())
        words2 = set(text2.lower().replace("?", "").replace("！", "").replace("。", "").split())
        
        if not words1 or not words2:
            return 0.0
        
        intersection = words1 & words2
        union = words1 | words2
        
        return len(intersection) / len(union) if union else 0.0

    def analyze_deduction(self) -> Dict[str, Any]:
        """
        分析当前推理状态
        返回推理进度和建议
        """
        clues = self.get_clues()
        hypotheses = self.get_hypotheses()
        rules = self.get_rules()
        
        # 计算完成度
        total_items = len(self.items)
        verified_items = sum(1 for item in self.items.values() if item.verified)
        completion_rate = (verified_items / total_items) * 100 if total_items > 0 else 0
        
        # 计算连接密度
        total_possible_connections = total_items * (total_items - 1) / 2 if total_items > 1 else 0
        actual_connections = sum(len(item.connections) for item in self.items.values()) / 2
        connection_density = (actual_connections / total_possible_connections) * 100 if total_possible_connections > 0 else 0
        
        # 生成建议
        suggestions = []
        if len(clues) == 0:
            suggestions.append("请先收集线索")
        if len(hypotheses) == 0 and len(clues) >= 2:
            suggestions.append("根据已收集的线索，尝试提出假设")
        if len(rules) == 0 and len(hypotheses) >= 2:
            suggestions.append("尝试发现隐藏的规则")
        if connection_density < 30:
            suggestions.append("尝试建立更多线索之间的连接")
        
        return {
            "summary": {
                "total_items": total_items,
                "clues": len(clues),
                "hypotheses": len(hypotheses),
                "rules": len(rules),
                "questions": len(self.get_items_by_type("question")),
                "connections": int(actual_connections)
            },
            "metrics": {
                "completion_rate": round(completion_rate, 2),
                "connection_density": round(connection_density, 2),
                "verified_ratio": round((verified_items / total_items) * 100, 2) if total_items > 0 else 0
            },
            "suggestions": suggestions,
            "next_steps": self._generate_next_steps(clues, hypotheses, rules)
        }

    def _generate_next_steps(self, clues: List, hypotheses: List, rules: List) -> List[str]:
        """生成下一步建议"""
        steps = []
        
        if len(clues) < 3:
            steps.append("继续调查收集更多线索")
        elif len(hypotheses) < 2:
            steps.append("基于线索提出假设")
        elif len(rules) == 0:
            steps.append("分析矛盾点，尝试发现规则")
        else:
            steps.append("综合所有信息，准备指认真凶")
        
        return steps

    def to_dict(self) -> Dict[str, Any]:
        """转换为字典格式"""
        return {
            "items": {item_id: item.to_dict() for item_id, item in self.items.items()},
            "zoom": self.zoom,
            "pan_offset": self.pan_offset,
            "next_id": self.next_id
        }

    def from_dict(self, data: Dict[str, Any]):
        """从字典恢复"""
        self.items = {}
        for item_id, item_data in data.get("items", {}).items():
            item = InferenceBoardItem(
                item_id=item_data["id"],
                item_type=item_data["type"],
                content=item_data["content"],
                position=item_data.get("position", {"x": 0, "y": 0}),
                color=item_data.get("color", "#333")
            )
            item.connections = item_data.get("connections", [])
            item.created_at = item_data.get("created_at", datetime.now().timestamp())
            item.verified = item_data.get("verified", False)
            item.confidence = item_data.get("confidence", 0.0)
            self.items[item_id] = item
        
        self.zoom = data.get("zoom", 1.0)
        self.pan_offset = data.get("pan_offset", {"x": 0, "y": 0})
        self.next_id = data.get("next_id", 1)

# 测试函数
def test_inference_board():
    """测试推理板"""
    board = InferenceBoard()
    
    print("=== 推理板测试 ===")
    
    # 添加线索
    clue1_id = board.add_item("clue", "案发时间是晚上8点", {"x": 100, "y": 100})
    clue2_id = board.add_item("clue", "现场发现一把刀", {"x": 200, "y": 150})
    clue3_id = board.add_item("clue", "张三有不在场证明", {"x": 300, "y": 100})
    
    # 添加问题
    question1_id = board.add_item("question", "时间是否被污染？", {"x": 150, "y": 250})
    
    # 添加假设
    hypothesis1_id = board.add_item("hypothesis", "时间可能是反向的", {"x": 250, "y": 250})
    
    # 连接项目
    board.connect_items(clue1_id, question1_id)
    board.connect_items(question1_id, hypothesis1_id)
    
    # 分析推理
    analysis = board.analyze_deduction()
    print(f"\n推理分析:")
    print(f"  总项目数: {analysis['summary']['total_items']}")
    print(f"  线索数: {analysis['summary']['clues']}")
    print(f"  假设数: {analysis['summary']['hypotheses']}")
    print(f"  完成度: {analysis['metrics']['completion_rate']}%")
    print(f"  建议: {analysis['suggestions']}")
    
    # 建议连接
    suggestions = board.suggest_connections()
    print(f"\n推荐连接:")
    for suggestion in suggestions:
        print(f"  {suggestion['item1_content']} <-> {suggestion['item2_content']} (相似度: {suggestion['similarity']})")

if __name__ == "__main__":
    test_inference_board()
