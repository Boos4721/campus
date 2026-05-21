<template>
  <div class="page">
    <!-- 顶部状态栏 -->
    <div class="status-bar" v-if="editMode"></div>
    <div class="safe-top" v-else></div>

    <!-- 头部导航 -->
    <div class="header" :class="{ view: !editMode }">
      <div class="header-left" @click="goBack">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <span v-if="editMode">返回</span>
      </div>
      <h1 class="header-title">{{ editMode ? '编辑请假信息' : '请假详情' }}</h1>
      <div class="header-right" @click="toggleEdit">
        <svg v-if="!editMode" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
        <span v-if="!editMode">反馈</span>
        <span v-else style="color:#3399FE;font-weight:600">完成</span>
      </div>
    </div>

    <div class="tabs" v-if="!editMode">
      <div class="tab active">请假信息</div>
      <div class="tab">核验二维码</div>
    </div>

    <!-- 提示条 -->
    <div class="tip-bar" v-if="!editMode">
      <span class="tip-question">?</span>
      <span>如何销假？</span>
    </div>

    <div class="scroll-area">
      <!-- ====== 编辑模式表单 ====== -->
      <template v-if="editMode">
        <div class="form-card">
          <div class="form-card-title">模板书签</div>
          <div class="bookmark-actions">
            <button class="bookmark-btn primary" type="button" @click="saveBookmark">保存当前模板</button>
            <button class="bookmark-btn" type="button" @click="randomizeForm">随机生成</button>
          </div>
          <div v-if="bookmarks.length" class="bookmark-list">
            <div v-for="bookmark in bookmarks" :key="bookmark.id" class="bookmark-item">
              <button class="bookmark-name" type="button" @click="loadBookmark(bookmark.id)">
                {{ bookmark.name }}
              </button>
              <button class="bookmark-delete" type="button" @click="deleteBookmark(bookmark.id)">删除</button>
            </div>
          </div>
          <div v-else class="bookmark-empty">暂无模板书签</div>
        </div>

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
          <div class="form-group">
            <label>开始时间</label>
            <input type="datetime-local" v-model="startDateTimeInput" />
          </div>
          <div class="form-group">
            <label>结束时间</label>
            <input type="datetime-local" v-model="endDateTimeInput" />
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
            <label>抄送人</label>
            <input v-model="form.chaosongRen" placeholder="如 无 / 已选择1人" />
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
            <label>审批意见</label>
            <input v-model="form.yijiShenpiYijian" placeholder="如 无" />
          </div>
          <div class="form-group">
            <label>审批流程步数</label>
            <input v-model="form.approvalStepCount" placeholder="如 1" />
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
          <div class="form-group switch-group">
            <label>显示附件</label>
            <input class="switch-input" type="checkbox" v-model="form.showAttachment" />
          </div>
          <div class="form-group" v-if="form.showAttachment">
            <label>上传附件图片</label>
            <input type="file" accept="image/*" @change="handleAttachmentUpload" />
            <button v-if="form.attachmentImage" class="clear-image-btn" type="button" @click="clearAttachmentImage">移除图片</button>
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
        <section class="leave-hero">
          <div class="hero-row">
            <div class="approved">
              <span class="approved-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="#fff"></circle>
                  <path d="M6.8 12.2l3.3 3.3 7.2-7.4" fill="none" stroke="#10b85f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
              </span>
              <span>审批已通过</span>
            </div>
            <div class="profile-link">个人信息 &gt;</div>
          </div>
          <div class="hero-status">正在休假中</div>
          <div class="hero-stripes" aria-hidden="true"></div>
        </section>

        <section class="summary-panel">
          <div class="summary-grid">
            <div><span>请假类型：</span><strong>{{ form.qingjiaLeixing }}</strong></div>
            <div><span>需要离校：</span><strong class="leave-school-value">{{ xuyaoLixiaoText }}</strong></div>
          </div>
          <div class="rule-line">
            <span>销假规则：</span>
            <strong>离校请假需要销假，非离校请假无需销假</strong>
            <a>查看 &gt;</a>
          </div>
          <div class="actual-line"><span>实际休假时间：</span><strong>{{ form.shijiXiujiaShijian || '-' }}</strong></div>
        </section>

        <!-- 请假申请详情 -->
        <section class="application-section">
          <h2>我的 请假申请</h2>
          <div class="duration-badge">{{ computedDuration }}</div>
          <div class="info-row time-row">
            <span class="label">开始时间：</span>
            <span class="value bold time-value">
              <span class="time-date">{{ splitLeaveTime(form.kaishiShijian).date }}</span>
              <span class="time-clock">
                <span v-for="(char, index) in splitLeaveTime(form.kaishiShijian).timeChars" :key="index">{{ char }}</span>
              </span>
            </span>
          </div>
          <div class="info-row time-row">
            <span class="label">结束时间：</span>
            <span class="value bold time-value">
              <span class="time-date">{{ splitLeaveTime(form.jieshuShijian).date }}</span>
              <span class="time-clock">
                <span v-for="(char, index) in splitLeaveTime(form.jieshuShijian).timeChars" :key="index">{{ char }}</span>
              </span>
            </span>
          </div>
          <div class="info-row">
            <span class="label">审批流程：</span>
            <span class="value">共{{ form.approvalStepCount || 1 }}步 <a>查看&gt;</a></span>
          </div>
          <div class="info-row no-wrap-row" v-if="form.jinjiLianxiren">
            <span class="label">紧急联系人：</span>
            <span class="value">{{ form.jinjiLianxiren }}</span>
          </div>
          <div class="info-row">
            <span class="label">请假原因：</span>
            <span class="value">{{ form.qingjiaYuanyin }}</span>
          </div>
          <div class="info-row">
            <span class="label">发起位置：</span>
            <span class="value blue">{{ form.faqiWeizhi || '未授权定位' }}</span>
          </div>
          <div class="info-row">
            <span class="label">抄送人：</span>
            <span class="value">{{ form.chaosongRen || '无' }} <a v-if="form.chaosongRen && form.chaosongRen !== '无'">查看&gt;</a></span>
          </div>
          <div class="info-row" v-if="form.mudidi">
            <span class="label">目的地：</span>
            <span class="value">{{ form.mudidi }}</span>
          </div>
          <div class="info-row">
            <span class="label">宿舍信息：</span>
            <span class="value">{{ form.profile_dorm || '-' }}</span>
          </div>
          <div class="info-row attachment-row" v-if="form.showAttachment">
            <span class="label">附件：</span>
            <img v-if="form.attachmentImage" class="attachment-image" :src="form.attachmentImage" alt="附件" />
            <span v-else class="paper-thumb">
              <span class="paper-head"></span>
              <span class="paper-line short"></span>
              <span class="paper-line"></span>
              <span class="paper-line"></span>
            </span>
          </div>
          <p class="promise">本人承诺填写的信息真实有效，并对本次提交请假申请的信息真实性负责。</p>
        </section>

        <!-- 审批流程 -->
        <section class="process-section">
          <h2>审批流程记录</h2>
          <div class="timeline">
            <div class="tl-item">
              <div class="tl-dot blue"></div>
              <div class="tl-content">
                <div class="tl-text">{{ form.faqiren }} - 发起申请</div>
                <div class="tl-date">{{ form.faqiShijian }}</div>
              </div>
            </div>
            <div class="tl-item muted">
              <div class="tl-dot green"></div>
              <div class="tl-content">
                <div class="tl-text">一级：{{ form.yijiShenpiRen }} - 审批<span class="pass-text">通过</span></div>
                <div class="tl-date">{{ form.yijiShenpiShijian }}</div>
              </div>
              <div class="tl-opinion-new">审批意见：{{ form.yijiShenpiYijian || '无' }}</div>
            </div>
            <div class="tl-line"></div>
          </div>
        </section>

        <div class="bottom-action-area"></div>

        <!-- 旧版卡片保留为编辑数据的结构参考，不在新版查看态显示 -->
        <div class="legacy-view" aria-hidden="true">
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

        </div>
      </template>
    </div>

    <!-- 底部按钮（查看模式） -->
    <div class="bottom-bar" v-if="!editMode">
      <div class="bottom-btn left" @click="goBack">转发</div>
      <div class="bottom-btn middle" @click="goBack">申请续假</div>
      <div class="bottom-btn right primary" @click="goBack">{{ xuyaoLixiaoText === '离校' ? '去销假' : '提前结束' }}</div>
    </div>

    <!-- 悬浮客服 -->
    <div class="cs-float" v-if="!editMode">
      <svg class="cs-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.3 13.2V12a7.7 7.7 0 0 1 15.4 0v1.2" />
        <path d="M6.2 12.4h-.5c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8h.5c.5 0 .9-.4.9-.9v-3c0-.5-.4-.9-.9-.9Z" />
        <path d="M17.8 12.4h.5c1 0 1.8.8 1.8 1.8v1.2c0 1-.8 1.8-1.8 1.8h-.5c-.5 0-.9-.4-.9-.9v-3c0-.5.4-.9.9-.9Z" />
        <path d="M16.9 17.4c-.7 1.3-1.8 1.9-3.5 1.9" />
        <circle cx="12.4" cy="19.3" r="1.1" />
      </svg>
      <span>智能客服</span>
    </div>
  </div>
</template>

<script>
const DEFAULT = {
  qingjiaLeixing: '事假',
  xuyaoLixiao: '否',
  kaishiShijian: '05-09 14:20',
  jieshuShijian: '05-09 16:00',
  zongShichang: '1小时40分钟',
  shijiXiujiaShijian: '-',
  jinjiLianxiren: '',
  qingjiaYuanyin: '这两天吹空调，然后鼻子堵住了喉咙疼',
  faqiWeizhi: '示例省示例市云湖区学苑路',
  chaosongRen: '已选择1人',
  mudidi: '',
  profile_dorm: '示例学院新校区-3号楼-234-4',
  faqiren: '学生甲',
  faqiShijian: '05-09 09:30',
  yijiShenpiRen: '辅导员甲',
  yijiShenpiShijian: '05-09 10:00',
  yijiShenpiYijian: '无',
  dangqianShenpiRen: '',
  approvalStepCount: '1',
  schoolName: '麻绳离宫大学',
  showAttachment: false,
  attachmentImage: '',
}

const RANDOM_NAMES = ['学生甲', '学生乙', '学生丙', '学生丁', '学生戊', '测试同学A', '测试同学B']
const RANDOM_APPROVERS = ['辅导员甲', '辅导员乙', '班主任甲', '班主任乙', '审批老师A', '审批老师B']
const RANDOM_REASONS = [
  '这两天吹空调，然后鼻子堵住了喉咙疼',
  '家里有事需要回去处理',
  '身体不舒服，需要休息观察',
  '肠胃不舒服，需要请假休息',
  '头疼发热，需要去医院检查',
  '外婆身体快不行了，要尽快回家',
  '临时有个人事务需要处理',
  '身体状态不好，想请假调整一下',
  '嗓子不舒服，需要休息并观察',
  '需要外出办理个人事项',
]
const RANDOM_LOCATIONS = [
  '示例省示例市云湖区学苑路',
  '示例省示例市青川区知行路',
  '示例省演示市东湖区校园路',
  '示例省演示市北城区明德路',
]
const RANDOM_DORMS = [
  '示例学院新校区-3号楼-234-1',
  '示例学院新校区-3号楼-234-4',
  '示例学院新校区-2号楼-318-2',
  '示例学院新校区-5号楼-416-3',
]

function pick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function pad(value) {
  return String(value).padStart(2, '0')
}

function formatLeaveTime(date) {
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000)
}

function createRandomDefault() {
  const now = new Date()
  const start = new Date(
    now.getFullYear(),
    Math.floor(Math.random() * 12),
    Math.floor(Math.random() * 25) + 1,
    [8, 9, 10, 14, 15, 16][Math.floor(Math.random() * 6)],
    [0, 10, 20, 30, 40, 50][Math.floor(Math.random() * 6)]
  )
  const duration = [100, 180, 280, 480, 1680, 6520][Math.floor(Math.random() * 6)]
  const end = addMinutes(start, duration)
  const applyTime = addMinutes(start, -(Math.floor(Math.random() * 360) + 60))
  const approveTime = addMinutes(applyTime, Math.floor(Math.random() * 90) + 20)
  const leaveSchool = Math.random() > 0.45

  return {
    ...DEFAULT,
    qingjiaLeixing: pick(['事假', '病假']),
    xuyaoLixiao: leaveSchool ? '离校' : '否',
    kaishiShijian: formatLeaveTime(start),
    jieshuShijian: formatLeaveTime(end),
    shijiXiujiaShijian: '-',
    jinjiLianxiren: leaveSchool ? `1${Math.floor(3000000000 + Math.random() * 6999999999)}` : '',
    qingjiaYuanyin: pick(RANDOM_REASONS),
    faqiWeizhi: pick(RANDOM_LOCATIONS),
    chaosongRen: Math.random() > 0.5 ? '已选择1人' : '无',
    mudidi: leaveSchool ? pick(['示例省/示例市/云湖区', '示例省/演示市/青川区', '示例省/样例市/明德街道']) : '',
    profile_dorm: pick(RANDOM_DORMS),
    faqiren: pick(RANDOM_NAMES),
    faqiShijian: formatLeaveTime(applyTime),
    yijiShenpiRen: pick(RANDOM_APPROVERS),
    yijiShenpiShijian: formatLeaveTime(approveTime),
    yijiShenpiYijian: '无',
    approvalStepCount: '1',
    showAttachment: false,
    attachmentImage: '',
  }
}

export default {
  name: 'LeaveDetail',
  data() {
    return {
      editMode: false,
      form: createRandomDefault(),
      bookmarks: [],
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
    computedDuration() {
      const minutes = this.getLeaveDurationMinutes(this.form.kaishiShijian, this.form.jieshuShijian)
      if (minutes == null) return this.form.zongShichang || '-'

      const days = Math.floor(minutes / 1440)
      const hours = Math.floor((minutes % 1440) / 60)
      const mins = minutes % 60

      const parts = []
      if (days) parts.push(`${days}天`)
      if (hours) parts.push(`${hours}小时`)
      if (mins || parts.length === 0) parts.push(`${mins}分钟`)
      return parts.join('')
    },
    startDateTimeInput: {
      get() {
        return this.toDateTimeLocalValue(this.form.kaishiShijian)
      },
      set(value) {
        this.form.kaishiShijian = this.fromDateTimeLocalValue(value)
      },
    },
    endDateTimeInput: {
      get() {
        return this.toDateTimeLocalValue(this.form.jieshuShijian)
      },
      set(value) {
        this.form.jieshuShijian = this.fromDateTimeLocalValue(value)
      },
    },
  },
  mounted() {
    this.loadForm()
    this.loadBookmarks()
  },
  methods: {
    loadForm() {
      const saved = localStorage.getItem('leaveDetailReferenceFormV4')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          Object.assign(this.form, parsed)
        } catch(e) {}
      }
      this._original = { ...this.form }
    },
    loadBookmarks() {
      const saved = localStorage.getItem('leaveDetailTemplateBookmarks')
      if (!saved) return
      try {
        const parsed = JSON.parse(saved)
        this.bookmarks = Array.isArray(parsed) ? parsed : []
      } catch(e) {
        this.bookmarks = []
      }
    },
    persistBookmarks() {
      localStorage.setItem('leaveDetailTemplateBookmarks', JSON.stringify(this.bookmarks))
    },
    saveBookmark() {
      const name = prompt('请输入书签名称', `${this.form.qingjiaLeixing || '请假'} ${this.form.kaishiShijian || ''}`)
      if (!name) return
      const bookmark = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name,
        data: { ...this.form },
      }
      this.bookmarks = [bookmark, ...this.bookmarks].slice(0, 20)
      this.persistBookmarks()
    },
    loadBookmark(id) {
      const bookmark = this.bookmarks.find(item => item.id === id)
      if (!bookmark) return
      this.form = { ...DEFAULT, ...bookmark.data }
    },
    deleteBookmark(id) {
      this.bookmarks = this.bookmarks.filter(item => item.id !== id)
      this.persistBookmarks()
    },
    randomizeForm() {
      this.form = createRandomDefault()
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
      localStorage.setItem('leaveDetailReferenceFormV4', serialized)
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
        this.form = createRandomDefault()
        localStorage.removeItem('leaveDetailReferenceFormV4')
        Object.keys(DEFAULT).forEach(k => localStorage.removeItem(k))
        this._original = { ...this.form }
      }
    },
    getLeaveDurationMinutes(startText, endText) {
      const start = this.parseLeaveDateTime(startText)
      const end = this.parseLeaveDateTime(endText)
      if (!start || !end) return null

      let endTime = end.getTime()
      const startTime = start.getTime()
      if (endTime < startTime) {
        end.setFullYear(end.getFullYear() + 1)
        endTime = end.getTime()
      }

      return Math.max(0, Math.round((endTime - startTime) / 60000))
    },
    parseLeaveDateTime(text) {
      if (!text) return null
      const match = String(text).trim().match(/^(?:(\d{4})[-/年])?(\d{1,2})[-/月](\d{1,2})(?:日)?\s+(\d{1,2}):(\d{1,2})$/)
      if (!match) return null

      const now = new Date()
      const year = Number(match[1] || now.getFullYear())
      const month = Number(match[2])
      const day = Number(match[3])
      const hour = Number(match[4])
      const minute = Number(match[5])
      const date = new Date(year, month - 1, day, hour, minute)

      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day ||
        date.getHours() !== hour ||
        date.getMinutes() !== minute
      ) {
        return null
      }
      return date
    },
    toDateTimeLocalValue(text) {
      const date = this.parseLeaveDateTime(text)
      if (!date) return ''
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      const minute = String(date.getMinutes()).padStart(2, '0')
      return `${year}-${month}-${day}T${hour}:${minute}`
    },
    fromDateTimeLocalValue(value) {
      if (!value) return ''
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return ''
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      const minute = String(date.getMinutes()).padStart(2, '0')
      return `${month}-${day} ${hour}:${minute}`
    },
    splitLeaveTime(value) {
      const parts = String(value || '').trim().split(/\s+/)
      if (parts.length >= 2) {
        const time = parts.slice(1).join(' ')
        return { date: parts[0], time, timeChars: time.split('') }
      }
      return { date: value || '', time: '', timeChars: [] }
    },
    handleAttachmentUpload(event) {
      const file = event.target.files && event.target.files[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = () => {
        this.form.attachmentImage = reader.result
      }
      reader.readAsDataURL(file)
    },
    clearAttachmentImage() {
      this.form.attachmentImage = ''
    },
    goBack() { this.$router.push('/') },
  },
}
</script>

<style scoped>
/* ====== Global ====== */
.page { background: #f3f5f7; min-height: 100vh; display: flex; flex-direction: column; color: #5f6978; font-family: "PingFang SC", "Helvetica Neue", Arial, sans-serif; }

/* ====== Status Bar ====== */
.status-bar { height: calc(env(safe-area-inset-top, 0px) + 16px); transition: background 0.3s; background: #3250E6; flex-shrink: 0; }
.safe-top { height: calc(env(safe-area-inset-top, 0px) + 16px); background: #fff; flex-shrink: 0; }

/* ====== Header ====== */
.header { display: flex; align-items: center; justify-content: space-between; padding: 0 18px 14px; transition: background 0.3s; color: #fff; background: #3250E6; flex-shrink: 0; }
.header.view { height: 54px; padding: 0 18px; background: #fff; color: #111; border-bottom: 1px solid #e9edf2; }
.header-left, .header-right { width: 72px; display: flex; align-items: center; gap: 4px; cursor: pointer; font-size: 14px; }
.header.view .header-left { color: #111; }
.header-right { justify-content: flex-end; color: #555; font-size: 15px; }
.header-title { font-size: 18px; font-weight: 600; margin: 0; color: inherit; }
.header.view .header-title { font-size: 16px; font-weight: 700; }
.header-right svg { stroke: #fff; }
.header-right span { color: #fff; }
.header.view .header-right span { color: #555; }
.header.view .header-right svg { display: none; }

/* ====== Tabs ====== */
.tabs { height: 40px; background: #fff; display: flex; align-items: stretch; flex-shrink: 0; border-bottom: 1px solid #edf0f3; }
.tab { flex: 1; display: flex; align-items: center; justify-content: center; color: #687383; font-size: 14px; position: relative; }
.tab.active { color: #2d9bff; font-weight: 600; }
.tab.active::after { content: ""; position: absolute; bottom: 0; left: 29%; right: 29%; height: 3px; background: #2f9bff; border-radius: 3px 3px 0 0; }

/* ====== Tip Bar ====== */
.tip-bar { background: #f6a534; display: flex; align-items: center; justify-content: center; height: 23px; gap: 5px; color: #fff; font-size: 15px; font-weight: 400; flex-shrink: 0; }
.tip-question { width: 16px; height: 16px; border-radius: 50%; background: #fff; color: #f6a534; display: inline-flex; align-items: center; justify-content: center; font-size: 14px; line-height: 1; font-weight: 800; }

/* ====== Scroll Area ====== */
.scroll-area { flex: 1; overflow-y: auto; padding: 0 0 50px; }

/* ====== Reference View ====== */
.leave-hero { height: 112px; background: linear-gradient(180deg, #08ae55 0%, #03dd7b 100%); color: #fff; position: relative; overflow: hidden; }
.hero-row { position: relative; display: flex; align-items: center; justify-content: flex-end; padding: 14px 34px 0; font-size: 17px; }
.approved { position: absolute; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 7px; font-size: 18px; font-weight: 400; letter-spacing: 1px; white-space: nowrap; }
.approved-icon { width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center; }
.approved-icon svg { width: 22px; height: 22px; display: block; }
.profile-link { font-size: 15px; }
.hero-status { text-align: center; font-size: 34px; line-height: 1.15; margin-top: 8px; font-weight: 500; letter-spacing: 6px; padding-left: 6px; }
.hero-stripes { position: absolute; left: 0; right: 0; bottom: 0; height: 22px; background: repeating-linear-gradient(135deg, #fff 0 34px, transparent 34px 70px); background-size: 99px 22px; animation: stripeMove 1.2s linear infinite; }
@keyframes stripeMove { from { background-position: 0 0; } to { background-position: 99px 0; } }
.summary-panel { background: #fff; padding: 13px 25px 15px; border-bottom: 12px solid #f2f4f7; color: #9aa3b1; font-size: 13px; line-height: 1.75; }
.summary-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
.summary-panel strong { color: #5f6978; font-weight: 400; }
.summary-panel .rule-line strong { color: #ff8a00; }
.leave-school-value { color: #333 !important; }
.rule-line { white-space: nowrap; overflow: hidden; text-overflow: clip; }
.rule-line a { color: #2d9bff; margin-left: 8px; text-decoration: none; }
.actual-line strong { color: #7a8391; }
.application-section, .process-section { background: #fff; padding: 22px 26px 24px; position: relative; border-bottom: 12px solid #f2f4f7; }
.application-section h2, .process-section h2 { margin: 0 0 14px; color: #202936; font-size: 16px; font-weight: 500; }
.info-row { display: grid; grid-template-columns: 74px minmax(0, 1fr); align-items: flex-start; min-height: 24px; font-size: 13px; line-height: 1.5; }
.info-row .label { width: auto; color: #9aa3b1; text-align: left; white-space: nowrap; }
.info-row .value { min-width: 0; color: #657080; word-break: break-word; }
.info-row .value.bold { font-size: 14px; font-weight: 800; color: #657080; letter-spacing: .5px; }
.time-row .time-value { display: grid; grid-template-columns: 48px 46px; column-gap: 2px; width: 96px; white-space: nowrap; font-family: "PingFang SC", "Helvetica Neue", Arial, sans-serif; font-variant-numeric: tabular-nums; font-feature-settings: "tnum"; }
.time-date { display: block; text-align: left; letter-spacing: 0; }
.time-clock { display: grid; grid-template-columns: repeat(5, 8px); justify-content: start; letter-spacing: 0; }
.time-clock span { display: block; width: 8px; text-align: center; }
.no-wrap-row .value { white-space: nowrap; word-break: keep-all; }
.info-row .value.blue, .info-row a { color: #2d9bff; text-decoration: none; }
.duration-badge { position: absolute; top: 55px; right: 26px; min-width: 118px; height: 34px; padding: 0 10px; border-radius: 5px; background: #eaf4ff; border: 1px solid #73b7ff; color: #2d9bff; display: flex; align-items: center; justify-content: center; font-size: 17px; font-weight: 700; }
.attachment-row { align-items: flex-start; margin-top: 2px; }
.paper-thumb { width: 64px; height: 64px; display: inline-flex; flex-direction: column; gap: 6px; padding: 8px; background: linear-gradient(145deg, #f5ead9, #ffffff 55%, #d8e0da); border: 1px solid #ddd; transform: rotate(1deg); overflow: hidden; }
.paper-head { width: 20px; height: 24px; border-radius: 2px; background: #c7b098; box-shadow: 28px 0 0 #ecddbd; }
.paper-line { height: 3px; background: #9fb18f; border-radius: 2px; }
.paper-line.short { width: 75%; }
.attachment-image { width: 64px; height: 64px; object-fit: cover; border: 1px solid #ddd; background: #f5f5f5; }
.promise { margin: ..1px 0 0; color: #ff8a00; font-size: 13px; line-height: 1; }
.process-section { padding-bottom: 34px; }
.process-section .timeline { padding-left: 5px; position: relative; }
.process-section .tl-item { display: flex; flex-wrap: wrap; column-gap: 16px; row-gap: 0; padding: 0 0 20px 0; position: relative; }
.process-section .tl-dot { width: 18px; height: 18px; border-radius: 50%; flex: 0 0 18px; margin-top: 4px; background: #fff; border: 2px solid #3b9fff; position: relative; z-index: 1; }
.process-section .tl-dot.blue { background: #fff; border: 2px solid #3b9fff; }
.process-section .tl-dot.green { background: #fff; border: 2px solid #1faf83; }
.process-section .tl-content { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-right: 0; }
.process-section .tl-text { font-size: 13px; color: #657080; font-weight: 400; }
.process-section .tl-date { font-size: 13px; color: #9ea6b2; white-space: nowrap; }
.process-section .tl-line { position: absolute; left: 13px; top: 24px; height: 36px; width: 1px; background: #dfe5ec; }
.pass-text { color: #16ad72; }
.tl-opinion-new { width: calc(100% - 34px); margin: 10px 0 0 34px; border: 1px solid #d9dee4; border-radius: 4px; padding: 9px 11px; color: #9aa3b1; font-size: 13px; background: #f6f7f9; }
.legacy-view { display: none; }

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
.bottom-action-area { height: 0; }

/* ====== Bottom Bar ====== */
.bottom-bar { position: fixed; bottom: -18px; left: 0; right: 0; height: 68px; display: flex; z-index: 100; box-shadow: 0 -1px 0 #e7ebf0; }
.bottom-btn { flex: 1; display: flex; align-items: flex-start; justify-content: center; padding-top: 14px; font-size: 17px; cursor: pointer; background: #fff; color: #606b79; border-left: 1px solid #e7ebf0; }
.bottom-btn:first-child { border-left: 0; }
.bottom-btn.right { background: #3399FE; color: #fff; }

/* ====== Customer Service Float ====== */
.cs-float { position: fixed; right: 0; top: 70%; background: #3399FE; border-radius: 7px 0 0 7px; width: 34px; padding: 12px 5px; display: flex; flex-direction: column; align-items: center; gap: 4px; z-index: 1000; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,.16); }
.cs-icon { width: 20px; height: 20px; stroke: #fff; stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; }
.cs-float span { color: #fff; font-size: 14px; writing-mode: vertical-rl; letter-spacing: 2px; }

/* ====== Edit Form ====== */
.form-card { background: #fff; border-radius: 12px; margin: 10px 12px; padding: 16px 14px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.form-card-title { font-size: 15px; font-weight: 600; color: #3250E6; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 2px solid #3250E6; }
.bookmark-actions { display: flex; gap: 10px; margin-bottom: 12px; }
.bookmark-btn { flex: 1; border: 0; border-radius: 8px; background: #f0f2f5; color: #606b79; padding: 10px 8px; font-size: 14px; font-weight: 600; }
.bookmark-btn.primary { background: #3399FE; color: #fff; }
.bookmark-list { display: flex; flex-direction: column; gap: 8px; }
.bookmark-item { display: flex; align-items: center; gap: 8px; background: #f8f9fb; border: 1px solid #edf0f3; border-radius: 8px; padding: 8px; }
.bookmark-name { flex: 1; border: 0; background: transparent; color: #333; text-align: left; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bookmark-delete { border: 0; background: transparent; color: #f56c6c; font-size: 13px; padding: 4px 6px; }
.bookmark-empty { color: #9aa3b1; font-size: 13px; }
.form-group { margin-bottom: 12px; }
.form-group label { display: block; font-size: 13px; color: #666; margin-bottom: 4px; font-weight: 500; }
.form-group input, .form-group select, .form-group textarea { width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; font-family: inherit; color: #333; background: #fafafa; transition: border 0.2s; outline: none; }
.form-group input[type="datetime-local"] { min-height: 42px; line-height: 20px; appearance: auto; -webkit-appearance: auto; }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #3399FE; background: #fff; box-shadow: 0 0 0 3px rgba(51,153,254,0.1); }
.form-group textarea { resize: vertical; }
.switch-group { display: flex; align-items: center; justify-content: space-between; }
.switch-group label { margin-bottom: 0; }
.switch-input { appearance: none; width: 48px !important; height: 28px; padding: 0 !important; border: none !important; border-radius: 999px !important; background: #d5dbe3 !important; position: relative; cursor: pointer; transition: background .2s; }
.switch-input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.2); transition: transform .2s; }
.switch-input:checked { background: #3399FE !important; }
.switch-input:checked::after { transform: translateX(20px); }
.clear-image-btn { margin-top: 8px; border: 0; border-radius: 8px; background: #f0f2f5; color: #606b79; padding: 8px 12px; font-size: 13px; }
.form-row { display: flex; gap: 10px; }
.flex-1 { flex: 1; }
.form-actions { margin: 16px 12px; display: flex; gap: 12px; }
.btn { flex: 1; padding: 12px; border-radius: 10px; font-size: 15px; font-weight: 600; border: none; cursor: pointer; text-align: center; }
.btn-primary { background: #3399FE; color: #fff; }
.btn-secondary { background: #f0f2f5; color: #666; }
.btn:active { opacity: 0.85; }
.bottom-spacer { height: 56px; }
</style>
