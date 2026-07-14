/**
 * 花销分类数据
 * 一级大类 → 二级小类 的两级结构
 */
export const categories = [
  {
    key: '餐饮',
    name: '餐饮',
    icon: '🍽️',
    children: [
      { key: '日常三餐', name: '日常三餐' },
      { key: '零食小吃', name: '零食小吃' },
      { key: '饮品', name: '饮品' },
      { key: '外卖', name: '外卖' },
      { key: '聚餐聚会', name: '聚餐聚会' },
    ],
  },
  {
    key: '交通',
    name: '交通',
    icon: '🚗',
    children: [
      { key: '公共交通', name: '公共交通' },
      { key: '出租车/网约车', name: '出租车/网约车' },
      { key: '加油充电', name: '加油充电' },
      { key: '停车费', name: '停车费' },
      { key: '车辆保养维修', name: '车辆保养维修' },
    ],
  },
  {
    key: '购物',
    name: '购物',
    icon: '🛒',
    children: [
      { key: '服饰鞋包', name: '服饰鞋包' },
      { key: '数码电子', name: '数码电子' },
      { key: '家居日用', name: '家居日用' },
      { key: '美妆护肤', name: '美妆护肤' },
      { key: '运动户外', name: '运动户外' },
    ],
  },
  {
    key: '住房',
    name: '住房',
    icon: '🏠',
    children: [
      { key: '房租', name: '房租' },
      { key: '水电燃气', name: '水电燃气' },
      { key: '物业费', name: '物业费' },
      { key: '维修装修', name: '维修装修' },
    ],
  },
  {
    key: '娱乐',
    name: '娱乐',
    icon: '🎮',
    children: [
      { key: '影视音乐', name: '影视音乐' },
      { key: '游戏', name: '游戏' },
      { key: '运动健身', name: '运动健身' },
      { key: '旅游度假', name: '旅游度假' },
      { key: '休闲玩乐', name: '休闲玩乐' },
    ],
  },
  {
    key: '医疗健康',
    name: '医疗健康',
    icon: '💊',
    children: [
      { key: '看病就医', name: '看病就医' },
      { key: '药品', name: '药品' },
      { key: '体检', name: '体检' },
      { key: '保健品', name: '保健品' },
    ],
  },
  {
    key: '教育学习',
    name: '教育学习',
    icon: '📚',
    children: [
      { key: '培训课程', name: '培训课程' },
      { key: '书籍资料', name: '书籍资料' },
      { key: '文具用品', name: '文具用品' },
      { key: '考试认证', name: '考试认证' },
    ],
  },
  {
    key: '人情往来',
    name: '人情往来',
    icon: '🎁',
    children: [
      { key: '送礼', name: '送礼' },
      { key: '红包', name: '红包' },
      { key: '捐赠', name: '捐赠' },
      { key: '婚礼丧葬', name: '婚礼丧葬' },
    ],
  },
  {
    key: '通讯',
    name: '通讯',
    icon: '📱',
    children: [
      { key: '手机话费', name: '手机话费' },
      { key: '网络宽带', name: '网络宽带' },
      { key: '快递物流', name: '快递物流' },
    ],
  },
  {
    key: '金融保险',
    name: '金融保险',
    icon: '💰',
    children: [
      { key: '保险', name: '保险' },
      { key: '手续费', name: '手续费' },
      { key: '贷款还款', name: '贷款还款' },
    ],
  },
  {
    key: '其他',
    name: '其他',
    icon: '📦',
    children: [
      { key: '其他支出', name: '其他支出' },
    ],
  },
];

/**
 * 根据一级大类 key 获取该大类下的所有二级小类
 */
export function getSubCategories(parentKey) {
  const parent = categories.find((c) => c.key === parentKey);
  return parent ? parent.children : [];
}

/**
 * 获取所有二级小类的扁平列表（用于选择器）
 */
export function getAllSubCategories() {
  return categories.flatMap((parent) =>
    parent.children.map((child) => ({
      ...child,
      parentKey: parent.key,
      parentName: parent.name,
      parentIcon: parent.icon,
    }))
  );
}
