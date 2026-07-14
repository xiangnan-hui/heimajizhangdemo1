/**
 * IndexedDB 数据库操作
 * 封装花销记录的增删改查
 */
import { openDB } from 'idb';

const DB_NAME = 'heima_jizhang';
const DB_VERSION = 1;
const STORE_NAME = 'expenses';

// 初始化数据库
async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // 创建账单存储表，用自增 id 作为主键
      const store = db.createObjectStore(STORE_NAME, {
        keyPath: 'id',
        autoIncrement: true,
      });
      // 建立日期索引，方便按月份查询
      store.createIndex('date', 'date');
      // 建立一级分类索引，方便按分类统计
      store.createIndex('parentCategory', 'parentCategory');
      // 建立二级分类索引
      store.createIndex('subCategory', 'subCategory');
    },
  });
}

/**
 * 添加一条花销记录
 * @param {{ amount: number, date: string, parentCategory: string, subCategory: string, note?: string }} expense
 */
export async function addExpense(expense) {
  const db = await getDB();
  return db.add(STORE_NAME, {
    ...expense,
    createdAt: new Date().toISOString(),
  });
}

/**
 * 删除一条花销记录
 * @param {number} id
 */
export async function deleteExpense(id) {
  const db = await getDB();
  return db.delete(STORE_NAME, id);
}

/**
 * 获取所有花销记录，按日期倒序
 */
export async function getAllExpenses() {
  const db = await getDB();
  const all = await db.getAll(STORE_NAME);
  // 按日期倒序排列（最新的在前面）
  return all.sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.id - a.id;
  });
}

/**
 * 根据月份获取花销记录
 * @param {string} yearMonth - 格式 "YYYY-MM"，如 "2026-07"
 */
export async function getExpensesByMonth(yearMonth) {
  const db = await getDB();
  const all = await db.getAll(STORE_NAME);
  return all
    .filter((e) => e.date.startsWith(yearMonth))
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.id - a.id;
    });
}

/**
 * 获取某月的花销统计（按一级分类汇总）
 * @param {string} yearMonth - 格式 "YYYY-MM"
 */
export async function getMonthlyStats(yearMonth) {
  const expenses = await getExpensesByMonth(yearMonth);
  const stats = {};
  let total = 0;

  expenses.forEach((e) => {
    const category = e.parentCategory || '其他';
    if (!stats[category]) {
      stats[category] = 0;
    }
    stats[category] += e.amount;
    total += e.amount;
  });

  // 转为数组格式，方便图表使用
  const breakdown = Object.entries(stats).map(([name, amount]) => ({
    name,
    amount,
    percent: total > 0 ? Math.round((amount / total) * 100) : 0,
  }));

  return { total, breakdown };
}

/**
 * 获取所有有记录的月份列表
 */
export async function getAvailableMonths() {
  const db = await getDB();
  const all = await db.getAll(STORE_NAME);
  const months = new Set();
  all.forEach((e) => {
    if (e.date && e.date.length >= 7) {
      months.add(e.date.substring(0, 7));
    }
  });
  return Array.from(months).sort().reverse();
}
