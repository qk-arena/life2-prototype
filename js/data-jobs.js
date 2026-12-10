(function(root){
'use strict';
const jobs=[
  {
    "id": "farmer",
    "zh": "农场工人",
    "en": "Farm worker",
    "industry": "farmer",
    "industryZh": "农业",
    "action": "farmer",
    "incomePct": [
      5,
      70
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "grower",
    "zh": "种植户",
    "en": "Crop grower",
    "industry": "farmer",
    "industryZh": "农业",
    "action": "farmer",
    "incomePct": [
      5,
      70
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "herder",
    "zh": "牧民",
    "en": "Herder",
    "industry": "farmer",
    "industryZh": "农业",
    "action": "farmer",
    "incomePct": [
      5,
      70
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "beekeeper",
    "zh": "养蜂人",
    "en": "Beekeeper",
    "industry": "farmer",
    "industryZh": "农业",
    "action": "farmer",
    "incomePct": [
      5,
      70
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "horticulturist",
    "zh": "园艺师",
    "en": "Horticulturist",
    "industry": "farmer",
    "industryZh": "农业",
    "action": "farmer",
    "incomePct": [
      5,
      70
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "gardening",
        "level": 2
      }
    }
  },
  {
    "id": "florist",
    "zh": "花艺师",
    "en": "Florist",
    "industry": "farmer",
    "industryZh": "农业",
    "action": "farmer",
    "incomePct": [
      5,
      70
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "gardening",
        "level": 2
      }
    }
  },
  {
    "id": "fisher",
    "zh": "渔民",
    "en": "Fisher",
    "industry": "fisher",
    "industryZh": "渔业",
    "action": "fisher",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "fishing",
        "level": 2
      }
    }
  },
  {
    "id": "fishmonger",
    "zh": "鱼贩",
    "en": "Fishmonger",
    "industry": "fisher",
    "industryZh": "渔业",
    "action": "fisher",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "aquaculture",
    "zh": "水产养殖员",
    "en": "Aquaculture worker",
    "industry": "fisher",
    "industryZh": "渔业",
    "action": "fisher",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "deckhand",
    "zh": "甲板水手",
    "en": "Deckhand",
    "industry": "fisher",
    "industryZh": "渔业",
    "action": "fisher",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "fishery_technician",
    "zh": "渔业技术员",
    "en": "Fisheries technician",
    "industry": "fisher",
    "industryZh": "渔业",
    "action": "fisher",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "boat_builder",
    "zh": "造船工",
    "en": "Boat builder",
    "industry": "fisher",
    "industryZh": "渔业",
    "action": "fisher",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "carpenter",
    "zh": "木匠",
    "en": "Carpenter",
    "industry": "craftsman",
    "industryZh": "制造与手工",
    "action": "craftsman",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "tailor",
    "zh": "裁缝",
    "en": "Tailor",
    "industry": "craftsman",
    "industryZh": "制造与手工",
    "action": "craftsman",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "potter",
    "zh": "陶艺师",
    "en": "Potter",
    "industry": "craftsman",
    "industryZh": "制造与手工",
    "action": "craftsman",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "craft",
        "level": 2
      }
    }
  },
  {
    "id": "welder",
    "zh": "焊工",
    "en": "Welder",
    "industry": "craftsman",
    "industryZh": "制造与手工",
    "action": "craftsman",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "mechanic",
    "zh": "机械维修工",
    "en": "Mechanic",
    "industry": "craftsman",
    "industryZh": "制造与手工",
    "action": "craftsman",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "jeweler",
    "zh": "珠宝匠",
    "en": "Jeweler",
    "industry": "craftsman",
    "industryZh": "制造与手工",
    "action": "craftsman",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "craft",
        "level": 2
      }
    }
  },
  {
    "id": "shopkeeper",
    "zh": "店主",
    "en": "Shopkeeper",
    "industry": "merchant",
    "industryZh": "商业与餐饮",
    "action": "merchant",
    "incomePct": [
      10,
      90
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "salesperson",
    "zh": "销售员",
    "en": "Salesperson",
    "industry": "merchant",
    "industryZh": "商业与餐饮",
    "action": "merchant",
    "incomePct": [
      10,
      90
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "baker",
    "zh": "面包师",
    "en": "Baker",
    "industry": "merchant",
    "industryZh": "商业与餐饮",
    "action": "merchant",
    "incomePct": [
      10,
      90
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "cooking",
        "level": 2
      }
    }
  },
  {
    "id": "cook",
    "zh": "厨师",
    "en": "Cook",
    "industry": "merchant",
    "industryZh": "商业与餐饮",
    "action": "merchant",
    "incomePct": [
      10,
      90
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "cooking",
        "level": 2
      }
    }
  },
  {
    "id": "server",
    "zh": "餐厅服务员",
    "en": "Restaurant server",
    "industry": "merchant",
    "industryZh": "商业与餐饮",
    "action": "merchant",
    "incomePct": [
      10,
      90
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "barista",
    "zh": "咖啡师",
    "en": "Barista",
    "industry": "merchant",
    "industryZh": "商业与餐饮",
    "action": "merchant",
    "incomePct": [
      10,
      90
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "primary_teacher",
    "zh": "小学教师",
    "en": "Primary school teacher",
    "industry": "teacher",
    "industryZh": "教育",
    "action": "teacher",
    "incomePct": [
      30,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "tutor",
    "zh": "家教",
    "en": "Tutor",
    "industry": "teacher",
    "industryZh": "教育",
    "action": "teacher",
    "incomePct": [
      30,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "preschool_teacher",
    "zh": "幼儿教师",
    "en": "Preschool teacher",
    "industry": "teacher",
    "industryZh": "教育",
    "action": "teacher",
    "incomePct": [
      30,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "librarian",
    "zh": "图书管理员",
    "en": "Librarian",
    "industry": "teacher",
    "industryZh": "教育",
    "action": "teacher",
    "incomePct": [
      30,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "coach",
    "zh": "教练",
    "en": "Coach",
    "industry": "teacher",
    "industryZh": "教育",
    "action": "teacher",
    "incomePct": [
      30,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 1,
      "hobby": {
        "id": "sports",
        "level": 2
      }
    }
  },
  {
    "id": "music_teacher",
    "zh": "音乐教师",
    "en": "Music teacher",
    "industry": "teacher",
    "industryZh": "教育",
    "action": "teacher",
    "incomePct": [
      30,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 1,
      "hobby": {
        "id": "music",
        "level": 2
      }
    }
  },
  {
    "id": "researcher",
    "zh": "研究员",
    "en": "Researcher",
    "industry": "scholar",
    "industryZh": "研究",
    "action": "scholar",
    "incomePct": [
      45,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "biologist",
    "zh": "生物学家",
    "en": "Biologist",
    "industry": "scholar",
    "industryZh": "研究",
    "action": "scholar",
    "incomePct": [
      45,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "historian",
    "zh": "历史学家",
    "en": "Historian",
    "industry": "scholar",
    "industryZh": "研究",
    "action": "scholar",
    "incomePct": [
      45,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "economist",
    "zh": "经济学家",
    "en": "Economist",
    "industry": "scholar",
    "industryZh": "研究",
    "action": "scholar",
    "incomePct": [
      45,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "chemist",
    "zh": "化学家",
    "en": "Chemist",
    "industry": "scholar",
    "industryZh": "研究",
    "action": "scholar",
    "incomePct": [
      45,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "archaeologist",
    "zh": "考古学家",
    "en": "Archaeologist",
    "industry": "scholar",
    "industryZh": "研究",
    "action": "scholar",
    "incomePct": [
      45,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "receptionist",
    "zh": "接待员",
    "en": "Receptionist",
    "industry": "clerk",
    "industryZh": "行政服务",
    "action": "clerk",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "bookkeeper",
    "zh": "簿记员",
    "en": "Bookkeeper",
    "industry": "clerk",
    "industryZh": "行政服务",
    "action": "clerk",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "secretary",
    "zh": "秘书",
    "en": "Secretary",
    "industry": "clerk",
    "industryZh": "行政服务",
    "action": "clerk",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "postal_worker",
    "zh": "邮政工作人员",
    "en": "Postal worker",
    "industry": "clerk",
    "industryZh": "行政服务",
    "action": "clerk",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "translator",
    "zh": "翻译",
    "en": "Translator",
    "industry": "clerk",
    "industryZh": "行政服务",
    "action": "clerk",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "customer_service",
    "zh": "客服人员",
    "en": "Customer service representative",
    "industry": "clerk",
    "industryZh": "行政服务",
    "action": "clerk",
    "incomePct": [
      15,
      85
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "civil_engineer",
    "zh": "土木工程师",
    "en": "Civil engineer",
    "industry": "engineer",
    "industryZh": "技术与工程",
    "action": "engineer",
    "incomePct": [
      35,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "software_developer",
    "zh": "软件开发员",
    "en": "Software developer",
    "industry": "engineer",
    "industryZh": "技术与工程",
    "action": "engineer",
    "incomePct": [
      35,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "electrician",
    "zh": "电工",
    "en": "Electrician",
    "industry": "engineer",
    "industryZh": "技术与工程",
    "action": "engineer",
    "incomePct": [
      35,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "architect",
    "zh": "建筑师",
    "en": "Architect",
    "industry": "engineer",
    "industryZh": "技术与工程",
    "action": "engineer",
    "incomePct": [
      35,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "technician",
    "zh": "技术员",
    "en": "Technician",
    "industry": "engineer",
    "industryZh": "技术与工程",
    "action": "engineer",
    "incomePct": [
      35,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "surveyor",
    "zh": "测量员",
    "en": "Surveyor",
    "industry": "engineer",
    "industryZh": "技术与工程",
    "action": "engineer",
    "incomePct": [
      35,
      100
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "civil_servant",
    "zh": "公务员",
    "en": "Civil servant",
    "industry": "official",
    "industryZh": "公共服务",
    "action": "official",
    "incomePct": [
      25,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "firefighter",
    "zh": "消防员",
    "en": "Firefighter",
    "industry": "official",
    "industryZh": "公共服务",
    "action": "official",
    "incomePct": [
      25,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "paramedic",
    "zh": "急救员",
    "en": "Paramedic",
    "industry": "official",
    "industryZh": "公共服务",
    "action": "official",
    "incomePct": [
      25,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "social_worker",
    "zh": "社会工作者",
    "en": "Social worker",
    "industry": "official",
    "industryZh": "公共服务",
    "action": "official",
    "incomePct": [
      25,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "judge",
    "zh": "法官",
    "en": "Judge",
    "industry": "official",
    "industryZh": "公共服务",
    "action": "official",
    "incomePct": [
      25,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 2
    }
  },
  {
    "id": "inspector",
    "zh": "检查员",
    "en": "Inspector",
    "industry": "official",
    "industryZh": "公共服务",
    "action": "official",
    "incomePct": [
      25,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 1
    }
  },
  {
    "id": "musician",
    "zh": "音乐家",
    "en": "Musician",
    "industry": "artist",
    "industryZh": "文化艺术",
    "action": "artist",
    "incomePct": [
      5,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "music",
        "level": 2
      }
    }
  },
  {
    "id": "painter",
    "zh": "画家",
    "en": "Painter",
    "industry": "artist",
    "industryZh": "文化艺术",
    "action": "artist",
    "incomePct": [
      5,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "painting",
        "level": 2
      }
    }
  },
  {
    "id": "illustrator",
    "zh": "插画师",
    "en": "Illustrator",
    "industry": "artist",
    "industryZh": "文化艺术",
    "action": "artist",
    "incomePct": [
      5,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "painting",
        "level": 2
      }
    }
  },
  {
    "id": "photographer",
    "zh": "摄影师",
    "en": "Photographer",
    "industry": "artist",
    "industryZh": "文化艺术",
    "action": "artist",
    "incomePct": [
      5,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "actor",
    "zh": "演员",
    "en": "Actor",
    "industry": "artist",
    "industryZh": "文化艺术",
    "action": "artist",
    "incomePct": [
      5,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "writer",
    "zh": "作家",
    "en": "Writer",
    "industry": "artist",
    "industryZh": "文化艺术",
    "action": "artist",
    "incomePct": [
      5,
      95
    ],
    "conditions": {
      "minAge": 18,
      "education": 0,
      "hobby": {
        "id": "reading",
        "level": 2
      }
    }
  },
  {
    "id": "caregiver",
    "zh": "护理员",
    "en": "Caregiver",
    "industry": "homemaker",
    "industryZh": "照护与家政",
    "action": "homemaker",
    "incomePct": [
      5,
      65
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "housekeeper",
    "zh": "家政员",
    "en": "Housekeeper",
    "industry": "homemaker",
    "industryZh": "照护与家政",
    "action": "homemaker",
    "incomePct": [
      5,
      65
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "childcarer",
    "zh": "育儿员",
    "en": "Childcare worker",
    "industry": "homemaker",
    "industryZh": "照护与家政",
    "action": "homemaker",
    "incomePct": [
      5,
      65
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "cleaner",
    "zh": "清洁工",
    "en": "Cleaner",
    "industry": "homemaker",
    "industryZh": "照护与家政",
    "action": "homemaker",
    "incomePct": [
      5,
      65
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "nursing_assistant",
    "zh": "护理助理",
    "en": "Nursing assistant",
    "industry": "homemaker",
    "industryZh": "照护与家政",
    "action": "homemaker",
    "incomePct": [
      5,
      65
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "home_aide",
    "zh": "家庭照护员",
    "en": "Home care aide",
    "industry": "homemaker",
    "industryZh": "照护与家政",
    "action": "homemaker",
    "incomePct": [
      5,
      65
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "driver",
    "zh": "司机",
    "en": "Driver",
    "industry": "none",
    "industryZh": "运输与体力劳动",
    "action": "clerk",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "courier",
    "zh": "快递员",
    "en": "Courier",
    "industry": "none",
    "industryZh": "运输与体力劳动",
    "action": "clerk",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "warehouse_worker",
    "zh": "仓库工人",
    "en": "Warehouse worker",
    "industry": "none",
    "industryZh": "运输与体力劳动",
    "action": "clerk",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "construction_worker",
    "zh": "建筑工人",
    "en": "Construction worker",
    "industry": "none",
    "industryZh": "运输与体力劳动",
    "action": "clerk",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "porter",
    "zh": "搬运工",
    "en": "Porter",
    "industry": "none",
    "industryZh": "运输与体力劳动",
    "action": "clerk",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  },
  {
    "id": "bus_driver",
    "zh": "公交司机",
    "en": "Bus driver",
    "industry": "none",
    "industryZh": "运输与体力劳动",
    "action": "clerk",
    "incomePct": [
      5,
      75
    ],
    "conditions": {
      "minAge": 18,
      "education": 0
    }
  }
];
if(typeof module!=='undefined'&&module.exports)module.exports=jobs;else root.L2_JOBS=jobs;
})(typeof window!=='undefined'?window:globalThis);
