window.THREE_PERIOD_PANEL_STATE = {
  "schema_version": "web-panel-state/v1",
  "generated_at": "2026-12-09T09:39:35+08:00",
  "currentDate": "2026-12-09",
  "current_date": "2026-12-09",
  "panel_payload_mode": "lite",
  "project": {
    "name": "tdx-ag-three-period-split",
    "base_dir": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split"
  },
  "run": {
    "date": "2026-12-09",
    "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09",
    "run_id": "20261209-morning-093501404356",
    "period": "morning",
    "status": "failed",
    "manifest_status": "ok",
    "lineage_status": "ok"
  },
  "reports": [
    {
      "key": "close",
      "label": "收盘报",
      "json_status": "missing",
      "markdown_status": "missing",
      "report_type": "close-report",
      "date": "2026-12-09",
      "generated_at": "",
      "recommendation_mode": "",
      "candidate_count": 0,
      "candidate_universe_count": 0,
      "scan_pool_count": 0,
      "handoff_count": 0,
      "buy_top3_count": 0,
      "json_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\close-report.json",
        "relative_path": "close-report.json",
        "exists": false
      },
      "markdown_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\close-report.md",
        "relative_path": "close-report.md",
        "exists": false
      },
      "markdown": {
        "exists": false,
        "status": "missing",
        "headings": [],
        "full_text": "",
        "excerpt": "",
        "focus_text": "",
        "char_count": 0
      },
      "schedule": {
        "scheduled_time": "14:50",
        "scheduled_at": "2026-12-09T14:50+08:00",
        "due": false,
        "automation_status": "not_due",
        "automation_status_label": "未到计划时间",
        "diagnosis_cn": "未到计划时间",
        "manifest_status": "missing",
        "manifest_json_status": "missing",
        "manifest_path": "workflow-manifest.close.json",
        "precondition_gaps_cn": [],
        "recovery_boundary_cn": "收盘报 14:50 必须有真实尾盘锁定快照；15:01 后若没有锁定快照，不得把后导出的自选股伪装成 14:50 决策。"
      }
    },
    {
      "key": "morning",
      "label": "早报",
      "json_status": "missing",
      "markdown_status": "missing",
      "report_type": "morning-report",
      "date": "2026-12-09",
      "generated_at": "",
      "recommendation_mode": "",
      "candidate_count": 0,
      "candidate_universe_count": 0,
      "scan_pool_count": 0,
      "handoff_count": 0,
      "buy_top3_count": 0,
      "json_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\morning-report.json",
        "relative_path": "morning-report.json",
        "exists": false
      },
      "markdown_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\morning-report.md",
        "relative_path": "morning-report.md",
        "exists": false
      },
      "markdown": {
        "exists": false,
        "status": "missing",
        "headings": [],
        "full_text": "",
        "excerpt": "",
        "focus_text": "",
        "char_count": 0
      },
      "schedule": {
        "scheduled_time": "09:35",
        "scheduled_at": "2026-12-09T09:35+08:00",
        "due": true,
        "automation_status": "precondition_failed",
        "automation_status_label": "前置条件失败",
        "diagnosis_cn": "计划时间已过，但正式报告或对应运行记录未落盘。",
        "manifest_status": "failed",
        "manifest_json_status": "ok",
        "manifest_path": "workflow-manifest.morning.json",
        "precondition_gaps_cn": [],
        "recovery_boundary_cn": "早报只允许在盘前/早盘窗口用当时新导出的行情快照补跑；进入午后或盘后后，不得伪造 09:35 早报，只能记录错过原因并让午报/复盘按缺口处理。"
      }
    },
    {
      "key": "noon",
      "label": "午报",
      "json_status": "missing",
      "markdown_status": "missing",
      "report_type": "noon-report",
      "date": "2026-12-09",
      "generated_at": "",
      "recommendation_mode": "",
      "candidate_count": 0,
      "candidate_universe_count": 0,
      "scan_pool_count": 0,
      "handoff_count": 0,
      "buy_top3_count": 0,
      "json_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\noon-report.json",
        "relative_path": "noon-report.json",
        "exists": false
      },
      "markdown_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\noon-report.md",
        "relative_path": "noon-report.md",
        "exists": false
      },
      "markdown": {
        "exists": false,
        "status": "missing",
        "headings": [],
        "full_text": "",
        "excerpt": "",
        "focus_text": "",
        "char_count": 0
      },
      "schedule": {
        "scheduled_time": "11:35",
        "scheduled_at": "2026-12-09T11:35+08:00",
        "due": false,
        "automation_status": "not_due",
        "automation_status_label": "未到计划时间",
        "diagnosis_cn": "未到计划时间",
        "manifest_status": "missing",
        "manifest_json_status": "missing",
        "manifest_path": "workflow-manifest.noon.json",
        "precondition_gaps_cn": [
          "当天早报未成功生成，午报不能补选新票。"
        ],
        "recovery_boundary_cn": "午报只允许在午盘到收盘前按早报 handoff 对象补跑；收盘后不得伪造或补造 11:35 午报，收盘报只能全池重扫并如实记录午报缺口。"
      }
    },
    {
      "key": "review",
      "label": "复盘报",
      "json_status": "missing",
      "markdown_status": "missing",
      "report_type": "review-report",
      "date": "2026-12-09",
      "generated_at": "",
      "recommendation_mode": "",
      "candidate_count": 0,
      "candidate_universe_count": 0,
      "scan_pool_count": 0,
      "handoff_count": 0,
      "buy_top3_count": 0,
      "json_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\review-report.json",
        "relative_path": "review-report.json",
        "exists": false
      },
      "markdown_file": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\review-report.md",
        "relative_path": "review-report.md",
        "exists": false
      },
      "markdown": {
        "exists": false,
        "status": "missing",
        "headings": [],
        "full_text": "",
        "excerpt": "",
        "focus_text": "",
        "char_count": 0
      },
      "schedule": {
        "scheduled_time": "20:00",
        "scheduled_at": "2026-12-09T20:00+08:00",
        "due": false,
        "automation_status": "not_due",
        "automation_status_label": "未到计划时间",
        "diagnosis_cn": "未到计划时间",
        "manifest_status": "missing",
        "manifest_json_status": "missing",
        "manifest_path": "workflow-manifest.review.json",
        "precondition_gaps_cn": [
          "复盘缺少成功前三报：收盘报、早报、午报"
        ],
        "recovery_boundary_cn": "复盘报可以盘后补跑，但只能回放已存在且成功的收盘/早报/午报；前三报缺失或失败时不得合成原始结论。"
      }
    }
  ],
  "gates": [
    {
      "key": "outer",
      "label": "外围闸门",
      "status": "missing",
      "score": "",
      "evidence_count": 0,
      "missing_count": 0,
      "limitations_count": 0,
      "top_evidence": [],
      "reason": ""
    },
    {
      "key": "domestic",
      "label": "国内闸门",
      "status": "missing",
      "score": "",
      "evidence_count": 0,
      "missing_count": 0,
      "limitations_count": 0,
      "top_evidence": [],
      "reason": ""
    },
    {
      "key": "emotion_trend",
      "label": "情绪/趋势闸门",
      "status": "missing",
      "score": "",
      "evidence_count": 0,
      "missing_count": 0,
      "limitations_count": 0,
      "top_evidence": [],
      "reason": ""
    }
  ],
  "candidates": [],
  "candidate_source_context": {},
  "four_layer_tracking": {
    "status": "missing",
    "period": "morning",
    "records": [],
    "summary": {},
    "tracking_coverage": {}
  },
  "overnight_report_brief": {
    "status": "partial",
    "covered_count": 0,
    "failed_count": 11,
    "query_symbol_count": 11,
    "source_groups": [
      "formal_top3",
      "open_drive_watch",
      "overnight_limit_watch",
      "theme_rotation_watch"
    ],
    "source_run_date": "2026-07-10",
    "records": [
      {
        "symbol": "002174",
        "name": "游族网络",
        "groups": [
          "formal_top3"
        ],
        "group_labels": [
          "正式 Top3"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "600633",
        "name": "浙数文化",
        "groups": [
          "formal_top3"
        ],
        "group_labels": [
          "正式 Top3"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "000990",
        "name": "诚志股份",
        "groups": [
          "open_drive_watch"
        ],
        "group_labels": [
          "早盘驱动观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "002201",
        "name": "九鼎新材",
        "groups": [
          "open_drive_watch"
        ],
        "group_labels": [
          "早盘驱动观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "002832",
        "name": "比音勒芬",
        "groups": [
          "open_drive_watch"
        ],
        "group_labels": [
          "早盘驱动观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "000980",
        "name": "众泰汽车",
        "groups": [
          "overnight_limit_watch"
        ],
        "group_labels": [
          "隔夜涨停观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "002929",
        "name": "润建股份",
        "groups": [
          "overnight_limit_watch"
        ],
        "group_labels": [
          "隔夜涨停观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "600986",
        "name": "浙文互联",
        "groups": [
          "overnight_limit_watch"
        ],
        "group_labels": [
          "隔夜涨停观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "002300",
        "name": "太阳电缆",
        "groups": [
          "theme_rotation_watch"
        ],
        "group_labels": [
          "题材轮动观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "600536",
        "name": "中国软件",
        "groups": [
          "theme_rotation_watch"
        ],
        "group_labels": [
          "题材轮动观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      },
      {
        "symbol": "601619",
        "name": "嘉泽新能",
        "groups": [
          "theme_rotation_watch"
        ],
        "group_labels": [
          "题材轮动观察"
        ],
        "original_text": "",
        "summary_short": "",
        "stance": "",
        "catalyst": "",
        "risk": "",
        "action_hint": "暂无龙虾结论",
        "status": "missing"
      }
    ],
    "final_ranking": {
      "items": [
        {
          "rank": 1,
          "symbol": "002174",
          "name": "游族网络",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 2,
          "symbol": "600633",
          "name": "浙数文化",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 3,
          "symbol": "000990",
          "name": "诚志股份",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 4,
          "symbol": "002201",
          "name": "九鼎新材",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 5,
          "symbol": "002832",
          "name": "比音勒芬",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 6,
          "symbol": "000980",
          "name": "众泰汽车",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 7,
          "symbol": "002929",
          "name": "润建股份",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 8,
          "symbol": "600986",
          "name": "浙文互联",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 9,
          "symbol": "002300",
          "name": "太阳电缆",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 10,
          "symbol": "600536",
          "name": "中国软件",
          "verdict": "",
          "text": "暂无龙虾结论"
        },
        {
          "rank": 11,
          "symbol": "601619",
          "name": "嘉泽新能",
          "verdict": "",
          "text": "暂无龙虾结论"
        }
      ],
      "summary": ""
    },
    "file": {
      "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-07-10\\overnight-report-brief.close.json",
      "relative_path": "runs/2026-07-10/overnight-report-brief.close.json",
      "exists": true,
      "size": 101647,
      "modified_at": "2026-07-10T15:08:05+08:00",
      "sha256": "0a9f31a83382ca4e42b33071ed9e95d78a2b20131af41037c32567395daadecf"
    }
  },
  "rule_upgrade_proposals": {
    "status": "missing",
    "summary": {
      "proposal_count": 0,
      "pending_count": 0,
      "approval_required": false
    },
    "proposals": [],
    "files": {
      "proposals": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\rule-upgrade-proposals.json",
        "relative_path": "rule-upgrade-proposals.json",
        "exists": false
      },
      "approvals": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\rule-upgrade-approvals.json",
        "relative_path": "rule-upgrade-approvals.json",
        "exists": false
      },
      "learning_validation": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\learning-validation.json",
        "relative_path": "learning-validation.json",
        "exists": false
      },
      "implementation": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\rule-upgrade-implementation.json",
        "relative_path": "rule-upgrade-implementation.json",
        "exists": false
      }
    }
  },
  "trader_review": {
    "schema_version": "trader_review_workbench.v1",
    "status": "missing",
    "date": "2026-12-09",
    "title": "交易员复盘工作台",
    "one_liner": "正式票收益样本不足，复盘只做资料不足标记。 正式票收益偏弱但证据不足以证明选股逻辑失效，先按纪律内亏损和数据/执行缺口拆分。",
    "market_tone_label": "偏弱复盘",
    "emotion_score": 48,
    "formal_sample_count": 0,
    "side_channel_sample_count": 0,
    "formal_return_text": "正式票收益样本不足，复盘只做资料不足标记。",
    "side_return_text": "旁路样本收益未完整定价，只能继续观察。",
    "return_source_close_date": "2026-12-09",
    "return_backfill_date": "2026-12-09",
    "return_context_text": "2026-12-09 当前样本",
    "cross_date_review_return": false,
    "core_cause": "正式票收益偏弱但证据不足以证明选股逻辑失效，先按纪律内亏损和数据/执行缺口拆分。",
    "consensus": {
      "official_view": "正式复盘负责回放当时结论、收益和错因归类。",
      "second_view": "龙虾第二复盘暂无有效正文，按本地复盘产物继续审计。",
      "final_resolution": "合议层只给复盘结论和待审动作，不生成第二套买入名单。",
      "validation_summary": "第二复盘意见只进入多日观察，不单日自动调规则。"
    },
    "decision_path": [],
    "loss_matrix": [
      {
        "label": "正式收益",
        "value": "--",
        "status": "ok",
        "detail": "正式票收益样本不足，复盘只做资料不足标记。"
      },
      {
        "label": "上午承接",
        "value": "0",
        "status": "ok",
        "detail": "上午走弱样本要先看执行纪律，不能直接等同选股失败。"
      },
      {
        "label": "旁路对比",
        "value": "--",
        "status": "watch",
        "detail": "旁路样本收益未完整定价，只能继续观察。"
      }
    ],
    "miss_attribution_matrix": [
      {
        "label": "无完全漏选强票",
        "count": 0,
        "detail": "当前未发现完全漏选强票，继续按多日样本观察。"
      }
    ],
    "missed_count": 0,
    "underestimated_count": 0,
    "side_channel_cards": [],
    "timeline": [
      {
        "time": "14:50",
        "label": "正式锁票",
        "detail": "只回放已锁定正式 Top3，不用晚间新数据覆盖当时解释层。"
      },
      {
        "time": "15:01",
        "label": "事实回填",
        "detail": "只补收益、快照和漏选事实，不重选股票。"
      },
      {
        "time": "20:00",
        "label": "复盘合议",
        "detail": "正式复盘和龙虾第二意见收敛成一个合议结论。"
      },
      {
        "time": "待确认",
        "label": "规则待审",
        "detail": "0 条提案等待用户确认，确认前不改规则。"
      }
    ],
    "rule_queue_summary": {
      "pending_count": 0,
      "approval_required": false,
      "highest_priority_cn": "",
      "items": []
    },
    "source_status": {
      "paper_trade_summary": "missing",
      "paper_trade_summary_scope": "canonical",
      "reverse_miss": "missing",
      "ultra_short_review": "missing",
      "longxia_second_review": "missing",
      "longxia_second_review_validation": "missing",
      "rule_upgrade_proposals": "missing",
      "four_layer_tracking": "missing",
      "review_markdown": "missing"
    },
    "source_files": {
      "paper_trade_summary": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\paper-trade-summary.json",
        "relative_path": "paper-trade-summary.json",
        "exists": false
      },
      "reverse_miss": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\reverse-miss.json",
        "relative_path": "reverse-miss.json",
        "exists": false
      },
      "ultra_short_review": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\ultra-short-review.json",
        "relative_path": "ultra-short-review.json",
        "exists": false
      },
      "longxia_second_review": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\second-review.longxia.review.json",
        "relative_path": "second-review.longxia.review.json",
        "exists": false
      },
      "longxia_second_review_validation": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\longxia-second-review-validation.json",
        "relative_path": "longxia-second-review-validation.json",
        "exists": false
      },
      "rule_upgrade_proposals": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\rule-upgrade-proposals.json",
        "relative_path": "rule-upgrade-proposals.json",
        "exists": false
      },
      "review_markdown": {
        "path": "C:\\Users\\1\\.openclaw-tdxclaw\\.openclaw\\workspace-tdxclaw\\tdx-ag-three-period-split\\runs\\2026-12-09\\review-report.md",
        "relative_path": "review-report.md",
        "exists": false
      }
    },
    "boundaries": {
      "readonly": true,
      "display_audit_only": true,
      "affects_formal_top3": false,
      "affects_candidate_ranking": false,
      "affects_three_gates": false,
      "affects_handoff": false,
      "affects_execution": false,
      "affects_trade_plan": false,
      "affects_formal_return": false,
      "does_not_create_buy_recommendation": true,
      "uses_locked_formal_context_only": true
    }
  },
  "automation_schedule": {
    "by_status": {
      "not_due": 3,
      "precondition_failed": 1
    },
    "items": [
      {
        "period": "close",
        "label": "收盘报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T14:50+08:00",
        "recovery_policy_cn": "收盘报 14:50 必须有真实尾盘锁定快照；15:01 后若没有锁定快照，不得把后导出的自选股伪装成 14:50 决策。"
      },
      {
        "period": "morning",
        "label": "早报",
        "status": "precondition_failed",
        "reason_cn": "计划时间已过，但正式报告或对应运行记录未落盘。",
        "scheduled_at": "2026-12-09T09:35+08:00",
        "recovery_policy_cn": "早报只允许在盘前/早盘窗口用当时新导出的行情快照补跑；进入午后或盘后后，不得伪造 09:35 早报，只能记录错过原因并让午报/复盘按缺口处理。"
      },
      {
        "period": "noon",
        "label": "午报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T11:35+08:00",
        "recovery_policy_cn": "午报只允许在午盘到收盘前按早报 handoff 对象补跑；收盘后不得伪造或补造 11:35 午报，收盘报只能全池重扫并如实记录午报缺口。"
      },
      {
        "period": "review",
        "label": "复盘报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T20:00+08:00",
        "recovery_policy_cn": "复盘报可以盘后补跑，但只能回放已存在且成功的收盘/早报/午报；前三报缺失或失败时不得合成原始结论。"
      }
    ],
    "missed_count": 0,
    "failed_count": 1,
    "incomplete_count": 0
  },
  "web_panel_status_summary": {
    "schema_version": "web-panel-status-summary/v1",
    "currentDate": "2026-12-09",
    "current_date": "2026-12-09",
    "status": "empty",
    "headline_cn": "当前日期 2026-12-09：0/4 四报已生成，前置失败 1 项",
    "report_ready_count": 0,
    "report_total_count": 4,
    "status_detail_counts": {
      "missing_count": 22,
      "invalid_count": 1,
      "incomplete_count": 0,
      "headwind_count": 0,
      "stale_count": 0,
      "empty_count": 0
    },
    "schedule_counts": {
      "not_due": 3,
      "precondition_failed": 1
    },
    "schedule_items": [
      {
        "period": "close",
        "label": "收盘报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T14:50+08:00",
        "recovery_policy_cn": "收盘报 14:50 必须有真实尾盘锁定快照；15:01 后若没有锁定快照，不得把后导出的自选股伪装成 14:50 决策。"
      },
      {
        "period": "morning",
        "label": "早报",
        "status": "precondition_failed",
        "reason_cn": "计划时间已过，但正式报告或对应运行记录未落盘。",
        "scheduled_at": "2026-12-09T09:35+08:00",
        "recovery_policy_cn": "早报只允许在盘前/早盘窗口用当时新导出的行情快照补跑；进入午后或盘后后，不得伪造 09:35 早报，只能记录错过原因并让午报/复盘按缺口处理。"
      },
      {
        "period": "noon",
        "label": "午报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T11:35+08:00",
        "recovery_policy_cn": "午报只允许在午盘到收盘前按早报 handoff 对象补跑；收盘后不得伪造或补造 11:35 午报，收盘报只能全池重扫并如实记录午报缺口。"
      },
      {
        "period": "review",
        "label": "复盘报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T20:00+08:00",
        "recovery_policy_cn": "复盘报可以盘后补跑，但只能回放已存在且成功的收盘/早报/午报；前三报缺失或失败时不得合成原始结论。"
      }
    ],
    "missing_reports": [
      "morning"
    ],
    "user_visible_note_cn": "顶部状态条只统计当前应当已经落盘的异常项；复盘未到时间、链路说明性节点和环境偏谨慎不再算作缺失或扫描不完整。"
  },
  "top_status_summary": {
    "schema_version": "web-panel-status-summary/v1",
    "currentDate": "2026-12-09",
    "current_date": "2026-12-09",
    "status": "empty",
    "headline_cn": "当前日期 2026-12-09：0/4 四报已生成，前置失败 1 项",
    "report_ready_count": 0,
    "report_total_count": 4,
    "status_detail_counts": {
      "missing_count": 22,
      "invalid_count": 1,
      "incomplete_count": 0,
      "headwind_count": 0,
      "stale_count": 0,
      "empty_count": 0
    },
    "schedule_counts": {
      "not_due": 3,
      "precondition_failed": 1
    },
    "schedule_items": [
      {
        "period": "close",
        "label": "收盘报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T14:50+08:00",
        "recovery_policy_cn": "收盘报 14:50 必须有真实尾盘锁定快照；15:01 后若没有锁定快照，不得把后导出的自选股伪装成 14:50 决策。"
      },
      {
        "period": "morning",
        "label": "早报",
        "status": "precondition_failed",
        "reason_cn": "计划时间已过，但正式报告或对应运行记录未落盘。",
        "scheduled_at": "2026-12-09T09:35+08:00",
        "recovery_policy_cn": "早报只允许在盘前/早盘窗口用当时新导出的行情快照补跑；进入午后或盘后后，不得伪造 09:35 早报，只能记录错过原因并让午报/复盘按缺口处理。"
      },
      {
        "period": "noon",
        "label": "午报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T11:35+08:00",
        "recovery_policy_cn": "午报只允许在午盘到收盘前按早报 handoff 对象补跑；收盘后不得伪造或补造 11:35 午报，收盘报只能全池重扫并如实记录午报缺口。"
      },
      {
        "period": "review",
        "label": "复盘报",
        "status": "not_due",
        "reason_cn": "未到计划时间",
        "scheduled_at": "2026-12-09T20:00+08:00",
        "recovery_policy_cn": "复盘报可以盘后补跑，但只能回放已存在且成功的收盘/早报/午报；前三报缺失或失败时不得合成原始结论。"
      }
    ],
    "missing_reports": [
      "morning"
    ],
    "user_visible_note_cn": "顶部状态条只统计当前应当已经落盘的异常项；复盘未到时间、链路说明性节点和环境偏谨慎不再算作缺失或扫描不完整。"
  },
  "visibility_audit": {},
  "summary": {
    "reports_present": 0,
    "json_invalid": 0,
    "candidates_visible": 0,
    "four_layer_visible": 0,
    "rule_upgrade_pending": 0,
    "trader_review_status": "missing",
    "data_sources_ok": 3,
    "warnings": 0,
    "automation_missed": 0,
    "automation_failed": 1,
    "automation_incomplete": 0,
    "lineage_nodes": 37,
    "automation_status_counts": {
      "not_due": 3,
      "precondition_failed": 1
    },
    "panel_payload_mode": "lite"
  },
  "warnings": [],
  "panel_payload_note_cn": "首屏先加载轻量状态；完整链路、历史收益和逐步流程由 current-state-full.js 异步补齐。",
  "deferred_full_state_keys": [
    "workflow_chain",
    "four_layer_tracking_by_period",
    "paper_trade",
    "artifacts",
    "data_sources"
  ]
};
