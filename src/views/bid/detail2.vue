<template>
  <div class="detail">
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/bid/list', query: { category: category } }">动态列表页</el-breadcrumb-item>
      <el-breadcrumb-item>动态详情</el-breadcrumb-item>
    </el-breadcrumb>

    <div class="content">
      <div class="title">{{ detailData.bidTitle }}</div>
      <div class="publish">
        <span>发布企业：{{ detailData.bidPublisher }}</span>
        <span>发布时间：{{ detailData.bidPublishDatetime }}</span>
      </div>
    </div>

    <div class="bidContent" v-html="detailData.bidContent"></div>

    <div class="attachment-section" style="margin-top: 30px; border-top: 1px dashed #ccc; padding-top: 20px;">
      <h3>附件下载：</h3>

      <div v-if="formattedAttachments.length > 0">
        <div class="files" v-for="(item, index) in formattedAttachments" :key="index">
          <div class="file-row">
            <i class="el-icon-document"></i>
            <span style="margin-left: 8px; margin-right: 20px;">{{ item.fileName }}</span>
            <el-button link type="primary" @click="downloadFile(item.fileName)">点击下载</el-button>
          </div>
        </div>
      </div>

      <div v-else>
        <el-empty description="暂无相关附件" :image-size="60"></el-empty>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getBidding } from '@/api/bid/bidding'
import axios from 'axios'

const route = useRoute()

// 路由参数
const id = route.query.id
const category = Number(route.query.category || 1)

// 详情数据
const detailData = ref({
  attachment: []
})

// 过滤掉 fileName 为空的附件"幽灵数据"
const formattedAttachments = computed(() => {
  const list = detailData.value.bidBiddingFilesList
  if (!list || !Array.isArray(list)) return []
  return list.filter(item => item && item.fileName)
})

// 获取详情
const getDetail = async (id) => {
  try {
    const res = await getBidding(id)
    console.log('接口返回数据:', res)
    detailData.value = res.data
  } catch (err) {
    console.error('获取详情失败:', err)
    ElMessage.error('获取详情失败，请稍后重试')
  }
}

// 下载附件
const downloadFile = (fileName) => {
  axios({
    method: 'get',
    url: import.meta.env.VITE_APP_BASE_API + '/procurement/downloadFile',
    params: { fileName },
    responseType: 'blob',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
    }
  }).then(res => {
    if (!res.data) return
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const link = document.createElement('a')
    link.href = url
    link.download = fileName.replace(/^[0-9a-f-]{36}-/, '') // 去除 UUID 前缀
    document.body.appendChild(link)
    link.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)
  }).catch(err => {
    console.error('下载失败:', err)
    ElMessage.error('下载失败，请检查文件是否存在')
  })
}

onMounted(() => {
  getDetail(id)
})
</script>

<style scoped>
.detail {
  padding: 20px;
  background-color: #fff;
  min-height: 500px;
}

.title {
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  margin: 20px 0;
}

.publish {
  text-align: center;
  color: #999;
  font-size: 14px;
}

.publish span {
  margin: 0 15px;
}


/* ... 其他样式保持不变 ... */

/* 核心容器 */
.detail {
  padding: 40px; /* 增加整体内边距，像一张A4纸 */
  background-color: #fff;
  min-height: 800px;
  max-width: 1000px; /* 限制最大宽度，阅读体验更好 */
  margin: 20px auto; /* 居中显示 */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); /* 加一点阴影，更有质感 */
}

/* 标题样式优化 */
.title {
  font-size: 28px;
  font-family: "SimHei", "Heiti SC", sans-serif; /* 标题用黑体更正式 */
  font-weight: bold;
  text-align: center;
  margin: 30px 0 15px 0;
  color: #333;
}

/* 发布信息灰色小字 */
.publish {
  text-align: center;
  color: #888;
  font-size: 14px;
  margin-bottom: 40px;
  border-bottom: 1px solid #eee; /* 加条分割线 */
  padding-bottom: 20px;
}

/* ★★★ 正文排版核心代码 ★★★ */
.bidContent {
  font-family: "FangSong", "仿宋", "STFangsong", serif; /* 公文标准字体：仿宋 */
  font-size: 18px; /* 字号稍微大一点，更庄重 */
  line-height: 1.8; /* 黄金行高，阅读不累 */
  color: #333;
  padding: 0 20px;
  text-align: justify; /* 两端对齐，消除右边参差不齐 */
}

/* 针对 v-html 内部元素的深度样式 */
.bidContent :deep(p) {
  margin-bottom: 1.5em; /* 段落间距 */
  text-indent: 2em; /* 首行缩进两个字（中文文档标准） */
  min-height: 1.5em;
}

/* 修复富文本编辑器带来的居中类 */
.bidContent :deep(.ql-align-center) {
  text-align: center;
  text-indent: 0; /* 居中时取消缩进 */
}

.bidContent :deep(.ql-align-right) {
  text-align: right;
  text-indent: 0;
}

/* 列表样式 */
.bidContent :deep(ul), .bidContent :deep(ol) {
  margin-left: 2em;
  margin-bottom: 1.5em;
}

/* 确保图片不会撑破页面 */
.bidContent :deep(img) {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 20px auto;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

/* 附件区域微调 */
.attachment-section {
  margin-top: 60px; /* 离正文远一点 */
  background: #f8f9fa; /* 浅灰色背景 */
  padding: 20px;
  border-radius: 4px;
  border: 1px solid #eee;
}


.file-row {
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}
</style>