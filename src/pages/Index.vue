<template>
  <div class="page">
    <!-- 状态栏 -->
    <div class="status-bar"></div>

    <!-- 顶部蓝色区域 -->
    <div class="top-section">
      <div class="top-bar">
        <span class="school-name">{{ schoolName }}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </div>

      <!-- 搜索框 -->
      <div class="search-box">
        <div class="search-inner">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <span class="search-placeholder">搜索应用名称/学工号/姓名等</span>
        </div>
      </div>

      <!-- 功能按钮网格 -->
      <div class="grid">
        <div class="grid-item" @click="navigateTo('/leave/detail')">
          <div class="icon-bg blue-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3399FE" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
              <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"></path>
            </svg>
          </div>
          <span class="grid-label">请假</span>
        </div>
        <div class="grid-item" @click="navigateTo('/leave/detail')">
          <div class="icon-bg purple-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C4DFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <span class="grid-label">个人信息</span>
        </div>
        <div class="grid-item" @click="navigateTo('/leave/detail')">
          <div class="icon-bg green-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <span class="grid-label">宿舍查寝</span>
        </div>
        <div class="grid-item" @click="navigateTo('/leave/detail')">
          <div class="icon-bg orange-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF9800" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <span class="grid-label">我的信息</span>
        </div>
        <div class="grid-item" @click="navigateTo('/leave/detail')">
          <div class="icon-bg red-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F44336" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="1"></circle>
              <circle cx="12" cy="5" r="1"></circle>
              <circle cx="12" cy="19" r="1"></circle>
            </svg>
          </div>
          <span class="grid-label">更多</span>
        </div>
      </div>
    </div>

    <!-- 白色内容区（底部圆角） -->
    <div class="content-area">
      <!-- 可以放一些校园资讯/通知卡片 -->
      <div class="info-card" @click="showNoticePopup = true">
        <div class="info-card-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#FE9900">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span>公告通知</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>
      </div>

      <!-- 常用服务卡片 -->
      <div class="info-card">
        <div class="info-card-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3399FE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
          </svg>
          <span>常用服务</span>
        </div>
        <div class="service-tags">
          <span class="service-tag" @click="navigateTo('/leave/detail')">请假</span>
          <span class="service-tag">课表</span>
          <span class="service-tag">成绩</span>
          <span class="service-tag">缴费</span>
        </div>
      </div>
    </div>

    <!-- 公告弹窗 -->
    <div v-if="showNoticePopup" class="notice-mask" @click.self="closeNotice">
      <div class="notice-dialog">
        <div class="notice-title">📢 {{ noticeTitle }}</div>
        <div class="notice-content">
          <div v-for="(p, idx) in noticeParas" :key="idx" class="notice-para">{{ p }}</div>
        </div>
        <div class="notice-actions">
          <button class="notice-btn plain" @click="closeNotice">关闭</button>
          <button class="notice-btn primary" @click="closeNoticeToday">今天不再显示</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PageIndex',
  data() {
    return {
      schoolName: '麻绳离宫大学',
      showNoticePopup: false,
      noticeTitle: '公告',
      noticeParas: [
        '既然你点开了这个软件，说明你大概率不在985、211，可能只是专科或普通院校。',
        '你或许天赋一般，或许高中没拼尽全力，也或许家里条件不错，不用太在意学历。',
        '但我想告诉你：学历从来不是人生的唯一答案。',
        '现在社会压力大，工作不好找，很多人会迷茫，觉得未来只能进厂、送外卖。',
        '可只要你愿意好好学、好好干，就一定能抓住更多机会，走更远的路。',
        '如果将来你真的成功了、有钱了、当了老板，一定别忘了初心，别为了利益去欺负普通人，',
        '别去压迫那些和曾经的你一样不容易的人。先做个善良的人，再做个厉害的人。',
      ],
    }
  },
  mounted() {
    const saved = localStorage.getItem('schoolName')
    if (saved) this.schoolName = saved
    const today = this.getTodayStr()
    if (localStorage.getItem('indexNoticeHideDate') !== today) {
      this.showNoticePopup = true
    }
  },
  methods: {
    navigateTo(url) { this.$router.push(url) },
    getTodayStr() {
      const d = new Date()
      return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
    },
    closeNotice() { this.showNoticePopup = false },
    closeNoticeToday() {
      localStorage.setItem('indexNoticeHideDate', this.getTodayStr())
      this.showNoticePopup = false
    },
  },
}
</script>

<style scoped>
.page { min-height: 100vh; background: #f0f2f5; }
.status-bar { height: 44px; background: #3250E6; }

/* 顶部蓝色区域 */
.top-section { background: #3250E6; padding: 0 16px 20px; position: relative; }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 4px 0 12px; }
.school-name { font-size: 20px; color: #fff; font-weight: 700; letter-spacing: 1px; }

/* 搜索框 */
.search-box { margin-bottom: 16px; }
.search-inner { background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); border-radius: 10px; padding: 10px 14px; display: flex; align-items: center; gap: 8px; }
.search-placeholder { color: rgba(255,255,255,0.7); font-size: 14px; }

/* 功能网格 */
.grid { display: flex; justify-content: space-between; gap: 6px; }
.grid-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; }
.icon-bg { width: 52px; height: 52px; border-radius: 16px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.blue-bg { background: #E3F2FD; }
.purple-bg { background: #F3E5F5; }
.green-bg { background: #E8F5E9; }
.orange-bg { background: #FFF3E0; }
.red-bg { background: #FFEBEE; }
.grid-label { color: #fff; font-size: 12px; font-weight: 500; }

/* 白色内容区 */
.content-area { padding: 16px; margin-top: -16px; }
.info-card { background: #fff; border-radius: 14px; padding: 16px; margin-bottom: 12px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); cursor: pointer; }
.info-card-header { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; color: #333; }
.info-card-header svg:last-child { margin-left: auto; }
.service-tags { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
.service-tag { padding: 6px 16px; border-radius: 999px; background: #f0f2f5; font-size: 13px; color: #666; cursor: pointer; }
.service-tag:active { background: #e0e2e5; }

/* ====== 通知弹窗 ====== */
.notice-mask { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 9999; display: flex; align-items: center; justify-content: center; }
.notice-dialog { width: 82%; max-width: 340px; max-height: 75vh; background: #fff; border-radius: 16px; padding: 20px 16px 14px; box-shadow: 0 12px 40px rgba(0,0,0,0.2); display: flex; flex-direction: column; }
.notice-title { font-size: 17px; font-weight: 700; color: #333; text-align: center; margin-bottom: 12px; }
.notice-content { flex: 1; max-height: 260px; overflow-y: auto; padding: 2px 4px; }
.notice-para { font-size: 14px; color: #555; line-height: 1.7; margin-bottom: 10px; }
.notice-actions { margin-top: 12px; display: flex; gap: 10px; }
.notice-btn { flex: 1; padding: 8px 0; font-size: 14px; border-radius: 24px; border: none; cursor: pointer; font-weight: 500; }
.notice-btn.plain { background: #f2f3f5; color: #333; }
.notice-btn.primary { background: #3399FE; color: #fff; }
</style>
