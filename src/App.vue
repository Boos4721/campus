<template>
  <div id="app-root">
    <router-view />
    <div v-if="!activated" class="activation-mask">
      <div class="activation-dialog">
        <div class="activation-title">请输入激活码</div>
        <input
          v-model.trim="activationCode"
          class="activation-input"
          type="password"
          placeholder="激活码"
          @keyup.enter="submitActivation"
        />
        <div v-if="activationError" class="activation-error">激活码错误</div>
        <button class="activation-button" type="button" @click="submitActivation">进入</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      activated: false,
      activationCode: '',
      activationError: false,
    }
  },
  mounted() {
    this.activated = localStorage.getItem('campusActivated') === 'yes'
  },
  methods: {
    submitActivation() {
      if (this.activationCode === 'boos') {
        localStorage.setItem('campusActivated', 'yes')
        this.activated = true
        this.activationError = false
        return
      }
      this.activationError = true
    },
  },
}
</script>

<style>
#app-root {
  width: 100%;
  min-height: 100vh;
  background: #f5f5f5;
}

.activation-mask {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(245, 247, 250, 0.96);
}

.activation-dialog {
  width: min(320px, 100%);
  padding: 22px 18px 18px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.16);
  font-family: "PingFang SC", "Helvetica Neue", Arial, sans-serif;
}

.activation-title {
  margin-bottom: 14px;
  color: #202936;
  font-size: 18px;
  font-weight: 600;
  text-align: center;
}

.activation-input {
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 1px solid #d9dee7;
  border-radius: 8px;
  outline: none;
  font-size: 15px;
  font-family: inherit;
}

.activation-input:focus {
  border-color: #3399fe;
  box-shadow: 0 0 0 3px rgba(51, 153, 254, 0.12);
}

.activation-error {
  margin-top: 8px;
  color: #f56c6c;
  font-size: 13px;
}

.activation-button {
  width: 100%;
  height: 42px;
  margin-top: 14px;
  border: 0;
  border-radius: 8px;
  background: #3399fe;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  font-family: inherit;
}
</style>
