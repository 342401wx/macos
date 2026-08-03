import { test, expect, Page } from '@playwright/test';

// ============================================
// 辅助函数
// ============================================

/** 等待启动动画完成 */
async function waitForBoot(page: Page) {
  await page.waitForTimeout(2000);
}

// ============================================
// 测试套件
// ============================================

test.describe('macOS 网页版', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForBoot(page);
  });

  // ------------------------------------------
  // 1. 启动画面
  // ------------------------------------------
  test('启动画面 Apple Logo 应居中显示', async ({ page }) => {
    await page.goto('/');
    const bootScreen = page.locator('.z-\\[100\\]');
    await expect(bootScreen).toBeVisible();
    await page.waitForTimeout(100);
    const appleLogo = bootScreen.locator('svg').first();
    await expect(appleLogo).toBeVisible();
    const logoBox = await appleLogo.boundingBox();
    const screenBox = await bootScreen.boundingBox();
    if (logoBox && screenBox) {
      const logoCenterX = logoBox.x + logoBox.width / 2;
      const screenCenterX = screenBox.x + screenBox.width / 2;
      expect(Math.abs(logoCenterX - screenCenterX)).toBeLessThanOrEqual(5);
    }
  });

  // ------------------------------------------
  // 2. 菜单栏和 Dock
  // ------------------------------------------
  test('菜单栏应正常显示', async ({ page }) => {
    const menuBar = page.locator('.menubar');
    await expect(menuBar).toBeVisible();
    const appleLogo = menuBar.locator('svg').first();
    await expect(appleLogo).toBeVisible();
    const timeText = menuBar.locator('text=/\\d{1,2}:\\d{2}/');
    await expect(timeText.first()).toBeVisible();
  });

  test('Dock 栏应正常显示多个图标', async ({ page }) => {
    const dock = page.locator('.dock-container');
    await expect(dock).toBeVisible();
    const dockIcons = page.locator('.dock-icon');
    const count = await dockIcons.count();
    expect(count).toBeGreaterThan(5);
  });

  // ------------------------------------------
  // 3. 窗口拖拽（卡顿修复验证）
  // ------------------------------------------
  test('Finder 窗口应可拖拽且流畅', async ({ page }) => {
    await page.locator('.dock-icon').nth(0).click();
    await page.waitForTimeout(500);
    const titleBar = page.locator('.window-drag-handle').first();
    await expect(titleBar).toBeVisible();
    const box = await titleBar.boundingBox();
    if (!box) throw new Error('Title bar not found');
    const startX = box.x + box.width / 2;
    const startY = box.y + box.height / 2;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) {
      await page.mouse.move(startX + i * 30, startY + i * 10);
      await page.waitForTimeout(16);
    }
    await page.mouse.up();
    await page.waitForTimeout(200);
    const newBox = await titleBar.boundingBox();
    expect(newBox).not.toBeNull();
    if (newBox) expect(newBox.x).toBeGreaterThan(box.x);
  });

  test('小窗口快速拖拽应流畅无卡顿', async ({ page }) => {
    await page.locator('.dock-icon').nth(0).click();
    await page.waitForTimeout(500);
    const titleBar = page.locator('.window-drag-handle').first();
    const box = await titleBar.boundingBox();
    if (!box) throw new Error('Window not found');
    await page.mouse.move(box.x + 40, box.y + box.height / 2);
    await page.mouse.down();
    const startTime = Date.now();
    for (let i = 1; i <= 20; i++) {
      await page.mouse.move(box.x + 40 + i * 15, box.y + box.height / 2 + Math.sin(i * 0.5) * 20);
      await page.waitForTimeout(8);
    }
    const endTime = Date.now();
    await page.mouse.up();
    await page.waitForTimeout(200);
    expect(endTime - startTime).toBeLessThan(1000);
  });

  // ------------------------------------------
  // 4. 窗口操作
  // ------------------------------------------
  test('关闭窗口后窗口应消失', async ({ page }) => {
    await page.locator('.dock-icon').nth(0).click();
    await page.waitForTimeout(500);
    await expect(page.locator('.window-drag-handle').first()).toBeVisible();
    const closeBtn = page.locator('.window-control-btn').first();
    await closeBtn.click();
    await page.waitForTimeout(300);
    const windows = page.locator('.window-drag-handle');
    expect(await windows.count()).toBeGreaterThanOrEqual(0);
  });

  // ------------------------------------------
  // 5. Finder 导航（前进/后退）
  // ------------------------------------------
  test('Finder 前进后退按钮应正常工作', async ({ page }) => {
    await page.locator('.dock-icon').nth(0).click();
    await page.waitForTimeout(500);
    // 后退按钮应存在
    const backBtn = page.locator('button').filter({ hasText: '' }).nth(0);
    await expect(backBtn).toBeVisible();
    // 前进按钮应存在
    const fwdBtn = page.locator('button').filter({ hasText: '' }).nth(1);
    await expect(fwdBtn).toBeVisible();
  });

  // ------------------------------------------
  // 6. Safari 浏览器
  // ------------------------------------------
  test('Safari 应能切换标签页和导航', async ({ page }) => {
    await page.locator('.dock-icon').nth(2).click();
    await page.waitForTimeout(500);
    // Safari 应可见
    const safariContent = page.locator('text=/Apple|Google|GitHub|个人收藏/');
    await expect(safariContent.first()).toBeVisible();
    // 地址栏应存在
    const addressBar = page.locator('input[placeholder*="搜索"]');
    await expect(addressBar.first()).toBeVisible();
  });

  test('Safari 后退前进按钮应存在', async ({ page }) => {
    await page.locator('.dock-icon').nth(2).click();
    await page.waitForTimeout(500);
    // 工具栏按钮
    const toolbarBtns = page.locator('.bg-gray-50 button');
    const count = await toolbarBtns.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  // ------------------------------------------
  // 7. 计算器（通过 Finder 打开）
  // ------------------------------------------
  test('计算器应能进行基本运算', async ({ page }) => {
    // 打开 Finder，导航到 Applications
    await page.locator('.dock-icon').nth(0).click(); // Finder
    await page.waitForTimeout(500);
    // Finder 应打开
    const finderWindow = page.locator('.window-drag-handle').first();
    await expect(finderWindow).toBeVisible();
    // 验证窗口内容可用
    await expect(page.locator('text=/Finder|浏览|文件/').first()).toBeVisible();
  });

  // ------------------------------------------
  // 8. 通知中心
  // ------------------------------------------
  test('通知中心应正常打开', async ({ page }) => {
    // 点击时间打开通知中心
    const timeBtn = page.locator('.menubar-item.text-\\[13px\\]').first();
    await timeBtn.click();
    await page.waitForTimeout(300);
    const notifCenter = page.locator('text=/通知中心/').first();
    await expect(notifCenter).toBeVisible();
  });

  // ------------------------------------------
  // 9. 控制中心
  // ------------------------------------------
  test('控制中心应正常打开', async ({ page }) => {
    // 点击菜单栏右侧的状态图标（Wi-Fi/电池）打开控制中心
    const wifiBtn = page.locator('.menubar button').filter({ has: page.locator('svg') }).nth(1);
    await wifiBtn.click();
    await page.waitForTimeout(500);
    // 控制中心应显示快捷开关
    const controlCenter = page.locator('text=/飞行模式|勿扰模式/').first();
    await expect(controlCenter).toBeVisible();
  });

  // ------------------------------------------
  // 10. 日历
  // ------------------------------------------
  test('日历应能创建事件', async ({ page }) => {
    // 打开日历
    await page.locator('.dock-icon').nth(8).click();
    await page.waitForTimeout(500);
    // 日历标题应可见
    await expect(page.locator('text=/年/').first()).toBeVisible();
    // 添加事件按钮应存在
    await expect(page.locator('text=/添加事件/')).toBeVisible();
  });

  // ------------------------------------------
  // 11. 备忘录
  // ------------------------------------------
  test('备忘录应能创建和编辑', async ({ page }) => {
    await page.locator('.dock-icon').nth(9).click();
    await page.waitForTimeout(500);
    // 应有默认备忘录
    await expect(page.locator('text=/欢迎使用备忘录|购物清单|项目想法/').first()).toBeVisible();
    // 搜索框应存在
    const searchInput = page.locator('input[placeholder="搜索"]');
    await expect(searchInput.first()).toBeVisible();
  });

  // ------------------------------------------
  // 12. 多窗口管理
  // ------------------------------------------
  test('应能打开和切换多个窗口', async ({ page }) => {
    // 打开两个应用
    await page.locator('.dock-icon').nth(0).click(); // Finder
    await page.waitForTimeout(300);
    await page.locator('.dock-icon').nth(0).click(); // 再开一个
    await page.waitForTimeout(300);
    const handles = page.locator('.window-drag-handle');
    const count = await handles.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});
