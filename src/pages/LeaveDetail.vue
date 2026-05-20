<template>
  <div class="page">
    <!-- 顶部状态栏 -->
    <div class="status-bar" :style="{ background: editMode ? '#fff' : '#3250E6' }"></div>

    <!-- 头部导航 -->
    <div class="header" :style="{ background: editMode ? '#fff' : '#3250E6' }">
      <div class="header-left" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <span>返回</span>
      </div>
      <h1 class="header-title">{{ editMode ? '编辑请假信息' : '请假详情' }}</h1>
      <div class="header-right" @click="toggleEdit">
        <svg v-if="!editMode" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
        <span v-if="!editMode">编辑</span>
        <span v-else style="color:#3399FE;font-weight:600">完成</span>
      </div>
    </div>

    <!-- 提示条 -->
    <div class="tip-bar" v-if="!editMode">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
        <circle cx="12" cy="12" r="10" fill="#FE9900"/>
        <text x="12" y="16" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">?</text>
      </svg>
      <span>如何销假？</span>
    </div>

    <div class="scroll-area">
      <!-- ====== 编辑模式表单 ====== -->
      <template v-if="editMode">
        <div class="form-card">
          <div class="form-card-title">基本信息</div>

          <div class="form-group">
            <label>发起人</label>
            <input v-model="form.faqiren" placeholder="姓名" />
          </div>
          <div class="form-group">
            <label>请假类型</label>
            <select v-model="form.qingjiaLeixing">
              <option>逃课离校</option>
              <option>事假</option>
              <option>病假</option>
              <option>公假</option>
              <option>其他</option>
            </select>
          </div>
          <div class="form-group">
            <label>是否离校</label>
            <select v-model="form.xuyaoLixiao">
              <option value="离校">离校</option>
              <option value="否">否（不离校）</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group flex-1">
              <label>开始时间</label>
              <input v-model="form.kaishiShijian" placeholder="如 10-28 16:00" />
            </div>
            <div class="form-group flex-1">
              <label>结束时间</label>
              <input v-model="form.jieshuShijian" placeholder="如 10-29 18:00" />
            </div>
          </div>
          <div class="form-group">
            <label>总时长</label>
            <input v-model="form.zongShichang" placeholder="如 60天" />
          </div>
          <div class="form-group">
            <label>请假原因</label>
            <textarea v-model="form.qingjiaYuanyin" rows="3" placeholder="请输入请假原因"></textarea>
          </div>
        </div>

        <div class="form-card">
          <div class="form-card-title">联系信息</div>
          <div class="form-group">
            <label>紧急联系人</label>
            <input v-model="form.jinjiLianxiren" placeholder="联系电话" />
          </div>
          <div class="form-group">
            <label>目的地</label>
            <input v-model="form.mudidi" placeholder="如 湖北省/武汉市/..." />
          </div>
          <div class="form-group">
            <label>宿舍信息</label>
            <input v-model="form.profile_dorm" placeholder="如 竹园1栋-101" />
          </div>
        </div>

        <div class="form-card">
          <div class="form-card-title">审批信息</div>
          <div class="form-group">
            <label>发起时间</label>
            <input v-model="form.faqiShijian" placeholder="如 04-29 20:10" />
          </div>
          <div class="form-group">
            <label>一级审批人</label>
            <input v-model="form.yijiShenpiRen" placeholder="审批人姓名" />
          </div>
          <div class="form-group">
            <label>一级审批时间</label>
            <input v-model="form.yijiShenpiShijian" placeholder="如 04-30 13:31" />
          </div>
          <div class="form-group">
            <label>当前审批人</label>
            <input v-model="form.dangqianShenpiRen" placeholder="当前审批人姓名" />
          </div>
        </div>

        <div class="form-card">
          <div class="form-card-title">其他</div>
          <div class="form-group">
            <label>学校名称</label>
            <input v-model="form.schoolName" placeholder="学校名称" @input="saveSchoolName" />
          </div>
          <div class="form-group">
            <label>发起位置</label>
            <input v-model="form.faqiWeizhi" placeholder="如 教学楼A栋" />
          </div>
          <div class="form-group">
            <label>实际休假时间</label>
            <input v-model="form.shijiXiujiaShijian" placeholder="可选" />
          </div>
        </div>

        <div class="form-actions">
          <button class="btn btn-secondary" @click="resetForm">恢复默认</button>
          <button class="btn btn-primary" @click="saveForm">保存修改</button>
        </div>
        <div class="bottom-spacer"></div>
      </template>

      <!-- ====== 查看模式 ====== -->
      <template v-else>
        <!-- 提交成功 -->
        <div class="success-banner">
          <div class="success-icon">
            <svg width="70" height="70" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="#E8F5E9"/>
              <path d="M30 52 L44 66 L72 38" stroke="#4CAF50" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="success-text">申请提交成功</div>
        </div>

        <!-- 信息卡片 -->
        <div class="detail-card">
          <div class="detail-card-header">
            <span>请假类型：</span>
            <span class="tag" :class="leaveTypeClass">{{ form.qingjiaLeixing }}</span>
            <span class="tag-outline" :class="leaveSchoolClass">{{ form.xuyaoLixiao }}</span>
          </div>
          <div class="detail-row">
            <span class="label">销假规则</span>
            <span class="value orange">{{ xiaoJiaGuiZeText }}</span>
            <span class="link">查看></span>
          </div>
          <div class="detail-row" v-if="form.shijiXiujiaShijian">
            <span class="label">实际休假时间</span>
            <span class="value">{{ form.shijiXiujiaShijian }}</span>
          </div>
        </div>

        <!-- 请假申请详情 -->
        <div class="detail-card">
          <div class="card-section-title">我的 请假申请</div>
          <div class="detail-item">
            <span class="label">开始时间</span>
            <span class="value bold">{{ form.kaishiShijian }}</span>
          </div>
          <div class="detail-item">
            <span class="label">结束时间</span>
            <span class="value bold">{{ form.jieshuShijian }}</span>
          </div>
          <div class="detail-item">
            <span class="label">审批流程</span>
            <span class="value">共2步 <a href="#">查看></a></span>
          </div>
          <div class="detail-item" v-if="form.jinjiLianxiren">
            <span class="label">紧急联系人</span>
            <span class="value">{{ form.jinjiLianxiren }}</span>
          </div>
          <div class="detail-item">
            <span class="label">请假原因</span>
            <span class="value">{{ form.qingjiaYuanyin }}</span>
          </div>
          <div class="detail-item">
            <span class="label">发起位置</span>
            <span class="value blue" v-if="form.faqiWeizhi">{{ form.faqiWeizhi }}</span>
            <span class="value gray" v-else>未授权定位</span>
          </div>
          <div class="detail-item">
            <span class="label">抄送人</span>
            <span class="value">无</span>
          </div>
          <div class="detail-item" v-if="form.mudidi">
            <span class="label">目的地</span>
            <span class="value">{{ form.mudidi }}</span>
          </div>
          <div class="detail-item">
            <span class="label">宿舍信息</span>
            <span class="value">{{ form.profile_dorm || '-' }}</span>
          </div>
          <div class="detail-notice">本人承诺填写的信息真实有效，并对本次提交请假申请的信息真实性负责。</div>
          <div class="duration-badge">{{ form.zongShichang }}</div>
        </div>

        <!-- 审批流程 -->
        <div class="detail-card">
          <div class="card-section-title">审批流程记录</div>
          <div class="timeline">
            <div class="tl-item">
              <div class="tl-dot blue"></div>
              <div class="tl-content">
                <div class="tl-text">{{ form.faqiren }} - 发起申请</div>
                <div class="tl-date">{{ form.faqiShijian }}</div>
              </div>
            </div>
            <div class="tl-item">
              <div class="tl-dot green"></div>
              <div class="tl-content">
                <div class="tl-text">一级：{{ form.yijiShenpiRen }} - 审批通过</div>
                <div class="tl-date">{{ form.yijiShenpiShijian }}</div>
                <div class="tl-opinion">审批意见：同意请假，注意安全，按时归队</div>
              </div>
            </div>
            <div class="tl-line"></div>
          </div>
        </div>

        <!-- 当前审批人 -->
        <div class="approver-bar">
          <span>当前审批人</span>
          <span class="approver-name">{{ form.dangqianShenpiRen }}</span>
        </div>

        <div class="bottom-action-area"></div>
      </template>
    </div>

    <!-- 底部按钮（查看模式） -->
    <div class="bottom-bar" v-if="!editMode">
      <div class="bottom-btn left" @click="goBack">撤回</div>
      <div class="bottom-btn right primary" @click="goBack">催一下审批人</div>
    </div>

    <!-- 悬浮客服 -->
    <div class="cs-float" v-if="!editMode">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
        <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c-1.657 0-3-4.03-3-9s1.343-9 3-9m0 18c1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 019-9"/>
      </svg>
      <span>智能客服</span>
    </div>
  </div>
</template>

<script>
const DEFAULT = {
  qingjiaLeixing: '逃课离校',
  xuyaoLixiao: '离校',
  kaishiShijian: '10-28 16:00',
  jieshuShijian: '10-29 18:00',
  zongShichang: '60天',
  shijiXiujiaShijian: '',
  jinjiLianxiren: '11451454188',
  qingjiaYuanyin: '没有放假，不想上课，离校回家放假，放假',
  faqiWeizhi: '',
  mudidi: '湖北省/武汉市/宇宙中心寿光市',
  profile_dorm: '',
  faqiren: '李银玺',
  faqiShijian: '04-29 20:10',
  yijiShenpiRen: '王小康',
  yijiShenpiShijian: '04-30 13:31',
  dangqianShenpiRen: '霍占星',
  schoolName: '麻绳离宫大学',
}

export default {
  name: 'LeaveDetail',
  data() {
    return {
      editMode: false,
      form: { ...DEFAULT },
      _original: null,
    }
  },
  computed: {
    xuyaoLixiaoText() {
      const v = this.form.xuyaoLixiao || ''
      return v.startsWith('离校') ? '离校' : '否'
    },
    xuyaoLixiaoClass() {
      return this.form.xuyaoLixiao?.startsWith('离校') ? '' : 'gray'
    },
    leaveTypeClass() {
      const map = { '事假': 'orange', '病假': 'red', '公假': 'green', '逃课离校': 'blue' }
      return map[this.form.qingjiaLeixing] || 'blue'
    },
    leaveSchoolClass() {
      return this.form.xuyaoLixiao?.startsWith('离校') ? 'orange' : 'gray'
    },
    xiaoJiaGuiZeText() {
      return this.form.xuyaoLixiao?.startsWith('离校')
        ? '离校请假需要销假，非离校请假无需销假'
        : '非离校请假无需销假'
    },
  },
  mounted() {
    this.loadForm()
  },
  methods: {
    loadForm() {
      Object.keys(DEFAULT).forEach(k => {
        const v = localStorage.getItem(k)
        if (v) this.form[k] = v
      })
      const saved = localStorage.getItem('leaveDetailForm')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          Object.assign(this.form, parsed)
        } catch(e) {}
      }
      this._original = { ...this.form }
    },
    saveSchoolName() {
      localStorage.setItem('schoolName', this.form.schoolName)
    },
    toggleEdit() {
      if (this.editMode) {
        // 保存
        this.saveForm()
      }
      this.editMode = !this.editMode
    },
    saveForm() {
      const serialized = JSON.stringify(this.form)
      localStorage.setItem('leaveDetailForm', serialized)
      // Also save individual keys for backward compat
      Object.keys(this.form).forEach(k => {
        localStorage.setItem(k, this.form[k])
      })
      if (this.form.schoolName) {
        localStorage.setItem('schoolName', this.form.schoolName)
      }
      this._original = { ...this.form }
      this.editMode = false
    },
    resetForm() {
      if (confirm('确定恢复默认设置？')) {
        this.form = { ...DEFAULT }
        localStorage.removeItem('leaveDetailForm')
        Object.keys(DEFAULT).forEach(k => localStorage.removeItem(k))
        this._original = { ...this.form }
      }
    },
    goBack() { this.$router.push('/') },
  },
}
</script>

<style scoped>
/* ====== Global ====== */
.page { background: #f0f2f5; min-height: 100vh; display: flex; flex-direction: column; }

/* ====== Status Bar ====== */
.status-bar { height: 44px; transition: background 0.3s; }

/* ====== Header ====== */
.header { display: flex; align-items: center; justify-content: space-between; padding: 0 12px 12px; transition: background 0.3s; color: #fff; }
.header-left, .header-right { display: flex; align-items: center; gap: 4px; cursor: pointer; font-size: 14px; }
.header-title { font-size: 18px; font-weight: 600; }
.header-right svg { stroke: #fff; }
.header-right span { color: #fff; }

/* ====== Tip Bar ====== */
.tip-bar { background: #FE9900; display: flex; align-items: center; justify-content: center; padding: 6px; gap: 6px; color: #fff; font-size: 13px; }

/* ====== Scroll Area ====== */
.scroll-area { flex: 1; overflow-y: auto; padding: 10px 0 80px; }

/* ====== Success Banner ====== */
.success-banner { display: flex; flex-direction: column; align-items: center; padding: 20px 0 10px; }
.success-text { font-size: 16px; color: #333; margin-top: 6px; font-weight: 500; }

/* ====== Detail Card (View Mode) ====== */
.detail-card { background: #fff; border-radius: 12px; margin: 10px 12px; padding: 16px 14px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); position: relative; }
.detail-card-header { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #9FA7B2; margin-bottom: 12px; }
.tag { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 12px; color: #fff; font-weight: 500; }
.tag.blue { background: #3399FE; }
.tag.orange { background: #FE9900; }
.tag.red { background: #F56C6C; }
.tag.green { background: #67C23A; }
.tag-outline { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 12px; border: 1px solid #ccc; color: #666; margin-left: auto; }
.tag-outline.orange { border-color: #FE9900; color: #FE9900; }
.tag-outline.gray { border-color: #ccc; color: #999; }
.detail-row { display: flex; align-items: center; font-size: 13px; padding: 6px 0; }
.detail-row .label { color: #9FA7B2; margin-right: 8px; white-space: nowrap; }
.detail-row .value { color: #333; }
.detail-row .value.orange { color: #FE9900; }
.detail-row .link { color: #3399FE; margin-left: auto; cursor: pointer; font-size: 12px; }

/* ====== Card Section ====== */
.card-section-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 12px; }
.detail-item { display: flex; justify-content: space-between; align-items: flex-start; padding: 8px 0; border-bottom: 1px solid #f5f5f5; font-size: 13px; }
.detail-item:last-child { border-bottom: none; }
.detail-item .label { color: #9FA7B2; white-space: nowrap; margin-right: 12px; }
.detail-item .value { color: #333; text-align: right; flex: 1; }
.detail-item .value.bold { font-weight: 600; }
.detail-item .value.blue { color: #3399FE; }
.detail-item .value.gray { color: #999; }
.detail-item a { color: #3399FE; text-decoration: none; }
.detail-notice { font-size: 12px; color: #FE9900; margin-top: 10px; }
.duration-badge { position: absolute; top: 50px; right: 14px; background: #E1F5FE; color: #3399FE; padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 500; border: 1px solid #b3d8f5; }

/* ====== Timeline ====== */
.timeline { padding-left: 8px; position: relative; }
.tl-item { display: flex; gap: 10px; padding: 0 0 16px 16px; position: relative; }
.tl-dot { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; margin-top: 3px; position: relative; z-index: 1; }
.tl-dot.blue { background: #3399FE; border: 2px solid #b3d8f5; }
.tl-dot.green { background: #67C23A; border: 2px solid #c2e7b0; }
.tl-content { flex: 1; padding-bottom: 4px; }
.tl-text { font-size: 14px; color: #333; }
.tl-date { font-size: 12px; color: #b3b3b3; }
.tl-opinion { margin-top: 6px; padding: 8px 10px; background: #f6f7f9; border-radius: 8px; font-size: 13px; color: #9FA8B1; }
.tl-line { position: absolute; left: 18px; top: 18px; bottom: 18px; width: 1px; background: #e0e0e0; }

/* ====== Approver ====== */
.approver-bar { background: #fff; margin: 10px 12px; padding: 14px 16px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; font-size: 14px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.approver-name { color: #999; }
.bottom-action-area { height: 20px; }

/* ====== Bottom Bar ====== */
.bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; height: 50px; display: flex; z-index: 100; }
.bottom-btn { flex: 1; display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer; }
.bottom-btn.left { background: #fff; color: #333; border-top: 1px solid #e0e0e0; }
.bottom-btn.right { background: #3399FE; color: #fff; }

/* ====== Customer Service Float ====== */
.cs-float { position: fixed; right: 0; top: 75%; background: #3399FE; border-radius: 8px 0 0 8px; width: 28px; padding: 10px 4px; display: flex; flex-direction: column; align-items: center; gap: 4px; z-index: 1000; cursor: pointer; }
.cs-float span { color: #fff; font-size: 10px; writing-mode: vertical-rl; letter-spacing: 2px; }

/* ====== Edit Form ====== */
.form-card { background: #fff; border-radius: 12px; margin: 10px 12px; padding: 16px 14px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.form-card-title { font-size: 15px; font-weight: 600; color: #3250E6; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #3250E6; }
.form-group { margin-bottom: 12px; }
.form-group label { display: block; font-size: 13px; color: #666; margin-bottom: 4px; font-weight: 500; }
.form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; font-family: inherit; color: #333; background: #fafafa; transition: border 0.2s; outline: none; }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #3399FE; background: #fff; box-shadow: 0 0 0 3px rgba(51,153,254,0.1); }
.form-group textarea { resize: vertical; }
.form-row { display: flex; gap: 10px; }
.flex-1 { flex: 1; }
.form-actions { margin: 16px 12px; display: flex; gap: 12px; }
.btn { flex: 1; padding: 12px; border-radius: 10px; font-size: 15px; font-weight: 600; border: none; cursor: pointer; text-align: center; }
.btn-primary { background: #3399FE; color: #fff; }
.btn-secondary { background: #f0f2f5; color: #666; }
.btn:active { opacity: 0.85; }
.bottom-spacer { height: 100px; }
</style>
