#!/usr/bin/env python3
"""
AI服务测试脚本
验证Claude API和Embedding接入是否正常
"""

import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from server.functions.ai_service import claude_service, embedding_service, rule_matching_engine

def test_embedding_service():
    """测试Embedding服务"""
    print("\n=== 测试Embedding服务 ===")
    
    test_texts = [
        "时间好像倒过来了",
        "钱的方向反了",
        "动机指向相反方向"
    ]
    
    embeddings = []
    for text in test_texts:
        print(f"生成Embedding: {text}")
        embedding = embedding_service.get_embedding(text)
        embeddings.append(embedding)
        print(f"向量长度: {len(embedding)}")
    
    if len(embeddings) >= 2:
        similarity = embedding_service.cosine_similarity(embeddings[0], embeddings[1])
        print(f"\n文本1和文本2的相似度: {similarity:.4f}")

def test_claude_service():
    """测试Claude服务"""
    print("\n=== 测试Claude服务 ===")
    
    test_prompt = "请用一句话描述逻辑病毒游戏的核心玩法"
    
    print(f"发送测试请求: {test_prompt}")
    response = claude_service.generate_response(test_prompt)
    print(f"响应结果: {response}")

def test_rule_matching():
    """测试规则匹配引擎"""
    print("\n=== 测试规则匹配引擎 ===")
    
    test_rules = [
        {
            "id": "rule_time_fold",
            "name": "时间折叠",
            "templates": [
                "时间好像倒过来了",
                "这个时间不太对",
                "时间顺序好像反了",
                "时钟是不是坏了",
                "时间线索指向相反方向"
            ],
            "keywords": ["时间", "倒", "反", "顺序", "时钟"]
        },
        {
            "id": "rule_money_reverse",
            "name": "金钱反向",
            "templates": [
                "钱的方向反了",
                "付款方向有问题",
                "金钱线索指向错误的人",
                "资金流向相反"
            ],
            "keywords": ["钱", "付款", "资金", "流向"]
        }
    ]
    
    test_inputs = [
        "时间好像倒过来了",
        "钱的方向反了",
        "动机指向相反方向"
    ]
    
    for input_text in test_inputs:
        print(f"\n测试输入: {input_text}")
        result = rule_matching_engine.match_rule(input_text, test_rules)
        print(f"匹配结果: {result}")

def test_npc_response():
    """测试NPC响应生成"""
    print("\n=== 测试NPC响应生成 ===")
    
    npc_personality = "冷静、逻辑性强的侦探助理，说话简洁明了"
    memory = ["案发时间是晚上8点", "受害者是一名企业家", "现场发现了一把刀"]
    question = "案发时你在哪里？"
    rules = ["时间折叠"]
    
    print(f"NPC性格: {npc_personality}")
    print(f"NPC记忆: {memory}")
    print(f"问题: {question}")
    print(f"被污染规则: {rules}")
    
    response = claude_service.generate_npc_response(npc_personality, memory, question, rules)
    print(f"NPC响应: {response}")

if __name__ == "__main__":
    print("=== 逻辑病毒 AI服务测试 ===")
    
    try:
        test_embedding_service()
        print("\n✓ Embedding服务测试完成")
    except Exception as e:
        print(f"\n✗ Embedding服务测试失败: {e}")
    
    try:
        test_claude_service()
        print("\n✓ Claude服务测试完成")
    except Exception as e:
        print(f"\n✗ Claude服务测试失败: {e}")
    
    try:
        test_rule_matching()
        print("\n✓ 规则匹配引擎测试完成")
    except Exception as e:
        print(f"\n✗ 规则匹配引擎测试失败: {e}")
    
    try:
        test_npc_response()
        print("\n✓ NPC响应生成测试完成")
    except Exception as e:
        print(f"\n✗ NPC响应生成测试失败: {e}")
    
    print("\n=== 测试结束 ===")
    print("\n注意: 需要在.env文件中配置API密钥才能进行真实API调用测试")
