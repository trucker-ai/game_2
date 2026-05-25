#!/usr/bin/env python3
"""
推理能量系统实现
支持能量消耗、恢复、购买等功能
"""

import json
from typing import Dict, Optional, Any
from datetime import datetime, timedelta

class EnergySystem:
    """推理能量系统"""
    
    DEFAULT_MAX_ENERGY = 30
    DEFAULT_RECOVERY_INTERVAL_MINUTES = 30
    RECOVERY_AMOUNT = 1  # 每次恢复的能量值
    
    def __init__(self, max_energy: int = DEFAULT_MAX_ENERGY, 
                 recovery_interval_minutes: int = DEFAULT_RECOVERY_INTERVAL_MINUTES):
        self.max_energy = max_energy
        self.current_energy = max_energy
        self.recovery_interval_minutes = recovery_interval_minutes
        self.last_recovery_time = datetime.now().timestamp()
        
        # 能量消耗配置
        self.consumption_rates = {
            "investigate": 2,      # 调查消耗
            "interrogate": 3,      # 问话消耗
            "hypothesis": 5,       # 提出假设消耗
            "accuse": 10,          # 指认消耗
            "hint": 0,             # 查看提示不消耗（但提示需要购买）
            "rule_attempt": 3      # 规则尝试消耗
        }

    def consume(self, action: str) -> bool:
        """
        消耗能量
        返回是否成功消耗
        """
        cost = self.consumption_rates.get(action, 1)
        
        if self.current_energy >= cost:
            self.current_energy -= cost
            return True
        return False

    def recover(self) -> int:
        """
        计算并应用能量恢复
        返回恢复的能量值
        """
        now = datetime.now().timestamp()
        time_since_last_recovery = now - self.last_recovery_time
        minutes_since = time_since_last_recovery / 60
        
        # 计算可以恢复的次数
        recovery_count = int(minutes_since // self.recovery_interval_minutes)
        
        if recovery_count > 0:
            energy_to_add = min(recovery_count * self.RECOVERY_AMOUNT, self.max_energy - self.current_energy)
            self.current_energy += energy_to_add
            self.last_recovery_time = now
            return energy_to_add
        
        return 0

    def add_energy(self, amount: int) -> int:
        """
        直接添加能量（通过购买等方式）
        返回实际添加的能量值
        """
        actual_added = min(amount, self.max_energy - self.current_energy)
        self.current_energy += actual_added
        return actual_added

    def get_remaining_time_until_recovery(self) -> int:
        """
        获取距离下次恢复还剩的分钟数
        """
        now = datetime.now().timestamp()
        time_since_last_recovery = now - self.last_recovery_time
        minutes_since = time_since_last_recovery / 60
        
        remaining = self.recovery_interval_minutes - minutes_since
        return max(0, int(remaining))

    def can_perform_action(self, action: str) -> bool:
        """
        检查是否有足够能量执行动作
        """
        cost = self.consumption_rates.get(action, 1)
        return self.current_energy >= cost

    def get_status(self) -> Dict[str, Any]:
        """
        获取能量状态
        """
        self.recover()  # 先计算恢复
        
        return {
            "current_energy": self.current_energy,
            "max_energy": self.max_energy,
            "percentage": round((self.current_energy / self.max_energy) * 100, 2),
            "remaining_minutes_until_recovery": self.get_remaining_time_until_recovery(),
            "recovery_interval_minutes": self.recovery_interval_minutes
        }

    def to_dict(self) -> Dict[str, Any]:
        """转换为字典格式"""
        return {
            "max_energy": self.max_energy,
            "current_energy": self.current_energy,
            "recovery_interval_minutes": self.recovery_interval_minutes,
            "last_recovery_time": self.last_recovery_time
        }

    def from_dict(self, data: Dict[str, Any]):
        """从字典恢复"""
        self.max_energy = data.get("max_energy", self.DEFAULT_MAX_ENERGY)
        self.current_energy = data.get("current_energy", self.max_energy)
        self.recovery_interval_minutes = data.get("recovery_interval_minutes", self.DEFAULT_RECOVERY_INTERVAL_MINUTES)
        self.last_recovery_time = data.get("last_recovery_time", datetime.now().timestamp())
        
        # 确保能量值有效
        if self.current_energy > self.max_energy:
            self.current_energy = self.max_energy
        if self.current_energy < 0:
            self.current_energy = 0

# 商业化相关常量
class EnergyShop:
    """能量商店"""
    
    PRODUCTS = {
        "small_recharge": {
            "id": "small_recharge",
            "name": "能量补给（小）",
            "description": "恢复10点能量",
            "energy_amount": 10,
            "price": 6,  # 6元
            "currency": "CNY"
        },
        "medium_recharge": {
            "id": "medium_recharge",
            "name": "能量补给（中）",
            "description": "恢复30点能量",
            "energy_amount": 30,
            "price": 15,
            "currency": "CNY"
        },
        "large_recharge": {
            "id": "large_recharge",
            "name": "能量补给（大）",
            "description": "恢复50点能量",
            "energy_amount": 50,
            "price": 25,
            "currency": "CNY"
        }
    }
    
    HINT_PRODUCT = {
        "id": "hint_3pack",
        "name": "提示包",
        "description": "获得3次提示机会",
        "hint_count": 3,
        "price": 3,
        "currency": "CNY"
    }

    @classmethod
    def get_product(cls, product_id: str) -> Optional[Dict[str, Any]]:
        """获取商品信息"""
        return cls.PRODUCTS.get(product_id)

    @classmethod
    def get_all_products(cls) -> Dict[str, Dict[str, Any]]:
        """获取所有商品"""
        return cls.PRODUCTS

# 测试函数
def test_energy_system():
    """测试能量系统"""
    energy = EnergySystem()
    
    print("=== 能量系统测试 ===")
    
    # 初始状态
    status = energy.get_status()
    print(f"初始状态: {status}")
    
    # 消耗能量
    print("\n消耗能量测试:")
    actions = ["investigate", "interrogate", "hypothesis"]
    for action in actions:
        success = energy.consume(action)
        status = energy.get_status()
        print(f"  {action}: {'成功' if success else '失败'}，剩余能量: {status['current_energy']}")
    
    # 添加能量
    print("\n添加能量测试:")
    added = energy.add_energy(20)
    status = energy.get_status()
    print(f"  添加20点能量，实际添加: {added}，剩余能量: {status['current_energy']}")
    
    # 测试购买
    print("\n商店商品:")
    for product_id, product in EnergyShop.get_all_products().items():
        print(f"  {product['name']}: ¥{product['price']} → {product['description']}")

if __name__ == "__main__":
    test_energy_system()
