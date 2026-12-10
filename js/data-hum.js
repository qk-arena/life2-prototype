(function(root){
'use strict';
// Original bilingual dilemmas; effects deliberately include a cost for either choice.
const data=[
  {
    "id": "hum_01",
    "tag": "family",
    "zh": "母亲请你隐瞒她的病情，父亲却追问检查结果。",
    "en": "Your mother asks you to hide her diagnosis, while your father asks about the results.",
    "choices": [
      {
        "zh": "遵守母亲的请求，让父亲暂时蒙在鼓里",
        "en": "Respect her request, leaving your father unaware for now.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "告诉父亲实情，违背母亲的信任",
        "en": "Tell your father, breaking your mother's confidence.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_02",
    "tag": "family",
    "zh": "兄弟借钱照顾孩子，却希望你不要告诉家人用途。",
    "en": "Your sibling borrows money for childcare but asks you to hide its purpose from the family.",
    "choices": [
      {
        "zh": "保守秘密，承担家人的误解",
        "en": "Keep the secret and accept the family's suspicion.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "说明用途，损害兄弟的信任",
        "en": "Explain the purpose and damage your sibling's trust.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_03",
    "tag": "family",
    "zh": "家人问你是否喜欢他们辛苦准备的礼物，你其实用不上。",
    "en": "Your family asks if you like their carefully chosen gift, which you cannot use.",
    "choices": [
      {
        "zh": "说出实情，冒险伤他们的心",
        "en": "Tell the truth and risk hurting them.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "表示喜欢，留下一个小小的谎言",
        "en": "Say you like it and carry a small lie.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_04",
    "tag": "family",
    "zh": "父亲想独自处理一件困难的事，却明显需要帮助。",
    "en": "Your father wants to handle a difficult task alone but clearly needs help.",
    "choices": [
      {
        "zh": "尊重他的决定，忍受自己的担忧",
        "en": "Respect his decision and live with the worry.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "介入帮忙，冒犯他的自尊",
        "en": "Step in and risk offending his pride.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_05",
    "tag": "family",
    "zh": "家人希望你参加团聚，而你答应陪朋友度过难关。",
    "en": "Your family wants you at a reunion, but you promised to support a friend in crisis.",
    "choices": [
      {
        "zh": "参加团聚，让朋友失望",
        "en": "Attend the reunion and disappoint your friend.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "陪伴朋友，错过家人的团聚",
        "en": "Stay with your friend and miss the reunion.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_06",
    "tag": "work",
    "zh": "同事的错误影响了项目，他们求你先别告诉主管。",
    "en": "A colleague's mistake affects a project, and they ask you not to tell the manager yet.",
    "choices": [
      {
        "zh": "给同事时间补救，承担项目风险",
        "en": "Give them time to fix it and risk the project.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "向主管说明，伤害同事的信任",
        "en": "Tell the manager and damage your colleague's trust.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_07",
    "tag": "work",
    "zh": "团队能拿到奖金，但前提是把未经验证的成果写进报告。",
    "en": "Your team can earn a bonus if you include an unverified result in a report.",
    "choices": [
      {
        "zh": "拒绝写入，让团队失去奖金",
        "en": "Refuse and cost the team its bonus.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "写入结果，承担误导他人的责任",
        "en": "Include it and accept responsibility for misleading others.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_08",
    "tag": "work",
    "zh": "你发现一位同事需要这份工作，却不适合负责安全检查。",
    "en": "You discover a colleague needs this job but is unsuited to safety checks.",
    "choices": [
      {
        "zh": "提出调岗，可能影响他们的收入",
        "en": "Request reassignment, potentially affecting their income.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "继续合作，承担检查出错的风险",
        "en": "Continue together and risk a faulty inspection.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_09",
    "tag": "work",
    "zh": "客户提出合法但会增加基层员工负担的紧急要求。",
    "en": "A client makes a legal urgent request that will burden frontline workers.",
    "choices": [
      {
        "zh": "接下要求，增加同事的负担",
        "en": "Accept and increase your coworkers' burden.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "拒绝要求，冒险失去客户",
        "en": "Refuse and risk losing the client.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_10",
    "tag": "work",
    "zh": "你有机会得到晋升，但需接替一位即将退休的同事。",
    "en": "You have a chance at promotion, but it would displace a colleague nearing retirement.",
    "choices": [
      {
        "zh": "接受晋升，让同事提前离岗",
        "en": "Accept and leave your colleague displaced.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "放弃机会，延迟自己的职业发展",
        "en": "Decline and delay your own career.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_11",
    "tag": "stranger",
    "zh": "雨夜，一位陌生人请求搭车，而你已答应准时接人。",
    "en": "On a rainy night, a stranger asks for a ride, but you promised to pick someone up on time.",
    "choices": [
      {
        "zh": "送陌生人一程，让等你的人迟到",
        "en": "Give the stranger a ride and make the other person wait.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "按约接人，留下陌生人淋雨",
        "en": "Keep your appointment and leave the stranger in the rain.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_12",
    "tag": "stranger",
    "zh": "排队时有人说自己有急事，希望插到你前面。",
    "en": "Someone in a queue says they have an emergency and asks to go ahead of you.",
    "choices": [
      {
        "zh": "让出位置，推迟自己的安排",
        "en": "Let them ahead and delay your plans.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "守住位置，可能耽误他们的急事",
        "en": "Keep your place and possibly delay their emergency.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_13",
    "tag": "stranger",
    "zh": "你捡到一只钱包，里面有联系信息和一笔急需的钱。",
    "en": "You find a wallet with contact details and money you urgently need.",
    "choices": [
      {
        "zh": "归还钱包，继续面对自己的困难",
        "en": "Return it and continue facing your own hardship.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "留下部分钱，亏欠失主",
        "en": "Keep some money and leave its owner short.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_14",
    "tag": "stranger",
    "zh": "陌生人请你作证，你只看到了争执的最后一部分。",
    "en": "A stranger asks you to testify, but you saw only the end of an argument.",
    "choices": [
      {
        "zh": "说出有限的所见，可能帮不上忙",
        "en": "Share your limited view, which may not help.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "拒绝作证，失去提供线索的机会",
        "en": "Decline to testify and lose a chance to offer a clue.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_15",
    "tag": "stranger",
    "zh": "邻居募集善款帮助陌生人，而你的预算只能支持一个熟悉的人。",
    "en": "Neighbors collect donations for a stranger, but your budget can support only one person you know.",
    "choices": [
      {
        "zh": "捐给陌生人，减少对熟人的帮助",
        "en": "Donate to the stranger and give less to someone you know.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "帮助熟人，错过这次募捐",
        "en": "Help someone you know and miss this appeal.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_16",
    "tag": "money",
    "zh": "朋友迟迟未还借款，你自己也要支付一笔账单。",
    "en": "A friend has not repaid a loan, and you have a bill due yourself.",
    "choices": [
      {
        "zh": "催促还款，给朋友增加压力",
        "en": "Ask for repayment and add to your friend's pressure.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "再等一等，承担自己的账单压力",
        "en": "Wait longer and bear the pressure of your own bill.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_17",
    "tag": "money",
    "zh": "你承诺低价卖出旧物，之后另一位买家提出更高价格。",
    "en": "You promised to sell an item cheaply, then another buyer offers more.",
    "choices": [
      {
        "zh": "遵守原价，放弃额外收入",
        "en": "Honor the price and give up extra income.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "接受高价，失信于第一位买家",
        "en": "Accept the higher offer and break your promise.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_18",
    "tag": "money",
    "zh": "共同旅行超出预算，朋友希望均摊你没有参加的活动费用。",
    "en": "A shared trip exceeds budget, and friends want to split the cost of an activity you skipped.",
    "choices": [
      {
        "zh": "均摊费用，压缩自己的预算",
        "en": "Split the cost and strain your budget.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "只付自己的部分，让朋友承担更多",
        "en": "Pay only your share and leave friends paying more.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_19",
    "tag": "money",
    "zh": "家人希望你动用储蓄支持他们的计划，而你正为自己的未来存钱。",
    "en": "Family asks you to use your savings for their plan while you are saving for your future.",
    "choices": [
      {
        "zh": "拿出储蓄，推迟自己的计划",
        "en": "Contribute savings and postpone your plans.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "保留储蓄，让家人缩减计划",
        "en": "Keep your savings and force your family to scale back.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_20",
    "tag": "money",
    "zh": "你答应免费帮忙，如今发现工作量远超预期。",
    "en": "You agreed to help for free, then discover the work is much larger than expected.",
    "choices": [
      {
        "zh": "履行承诺，牺牲休息时间",
        "en": "Keep your promise and give up your rest.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "重新商量报酬，让对方措手不及",
        "en": "Renegotiate payment and surprise the other person.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_21",
    "tag": "privacy",
    "zh": "朋友向你透露秘密，而另一位朋友正因不知情而误解他们。",
    "en": "A friend shares a secret while another misunderstands them for lack of context.",
    "choices": [
      {
        "zh": "保守秘密，让误解继续",
        "en": "Keep the secret and let the misunderstanding continue.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "解释缘由，泄露朋友的隐私",
        "en": "Explain and reveal your friend's private information.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_22",
    "tag": "privacy",
    "zh": "你发现伴侣写下烦恼的纸条，内容可能与你有关。",
    "en": "You find a note about your partner's worries that may concern you.",
    "choices": [
      {
        "zh": "不读纸条，继续面对不确定",
        "en": "Leave it unread and live with uncertainty.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "读完纸条，侵犯伴侣的隐私",
        "en": "Read it and invade your partner's privacy.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_23",
    "tag": "privacy",
    "zh": "社区想公开求助者名单以核对捐款，但求助者希望匿名。",
    "en": "A community wants to publish aid recipients to verify donations, but recipients want anonymity.",
    "choices": [
      {
        "zh": "保护匿名，降低捐款的可核查性",
        "en": "Protect anonymity and make donations harder to verify.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "公开名单，暴露求助者的处境",
        "en": "Publish the list and expose recipients' circumstances.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_24",
    "tag": "privacy",
    "zh": "你知道流言中的事实，却只能通过透露别人的私事来澄清。",
    "en": "You know the truth behind a rumor, but clearing it up would expose someone else's private life.",
    "choices": [
      {
        "zh": "保持沉默，容许流言传播",
        "en": "Stay silent and allow the rumor to spread.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "澄清流言，暴露别人的私事",
        "en": "Correct the rumor and expose someone else's private life.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_25",
    "tag": "privacy",
    "zh": "亲人问你另一位家人的住址，对方曾要求不要透露。",
    "en": "A relative asks for another family member's address, which that person asked you to keep private.",
    "choices": [
      {
        "zh": "拒绝透露，让亲人失望",
        "en": "Refuse to disclose it and disappoint your relative.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "给出地址，违背对方的请求",
        "en": "Give the address and break the other person's trust.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_26",
    "tag": "collective",
    "zh": "社区只能修缮一处设施：儿童游乐场或老人常用的步道。",
    "en": "The community can repair only one facility: a playground or a path used by older residents.",
    "choices": [
      {
        "zh": "支持游乐场，让步道继续破损",
        "en": "Support the playground and leave the path damaged.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "支持步道，让孩子继续等待",
        "en": "Support the path and leave children waiting.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_27",
    "tag": "collective",
    "zh": "团队投票决定加班完成公共项目，而你需要照顾家人。",
    "en": "Your team votes to work late on a public project, but your family needs care.",
    "choices": [
      {
        "zh": "留下加班，减少照顾家人的时间",
        "en": "Stay late and spend less time caring for family.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "按时离开，增加团队负担",
        "en": "Leave on time and increase the team's burden.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_28",
    "tag": "collective",
    "zh": "邻里希望举办热闹的节日活动，一位夜班居民需要白天休息。",
    "en": "Neighbors want a lively daytime celebration, while a night worker needs sleep.",
    "choices": [
      {
        "zh": "支持活动，打扰居民休息",
        "en": "Support the event and disturb the resident's rest.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "支持安静，限制邻里的庆祝",
        "en": "Support quiet and limit the neighborhood celebration.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_29",
    "tag": "collective",
    "zh": "学校只有一个名额参加比赛，一人准备充分，另一人从未有过机会。",
    "en": "A school has one competition place: one student is prepared, another has never had a chance.",
    "choices": [
      {
        "zh": "推荐准备充分的人，让新人继续等待",
        "en": "Recommend the prepared student and leave the newcomer waiting.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "推荐新人，让准备充分的人失望",
        "en": "Recommend the newcomer and disappoint the prepared student.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  },
  {
    "id": "hum_30",
    "tag": "collective",
    "zh": "村里要节约用水，共用花园和个人菜地都面临减水。",
    "en": "A village must save water, cutting supplies to a shared garden or private vegetable plots.",
    "choices": [
      {
        "zh": "优先共用花园，减少个人收成",
        "en": "Prioritize the shared garden and reduce private harvests.",
        "effects": {
          "h": 1,
          "so": -1
        }
      },
      {
        "zh": "优先个人菜地，让共用花园枯萎",
        "en": "Prioritize private plots and let the shared garden wither.",
        "effects": {
          "h": -1,
          "so": 1
        }
      }
    ]
  }
];
if(typeof module!=='undefined'&&module.exports)module.exports=data;else root.L2_HUM=data;
})(typeof window!=='undefined'?window:globalThis);
