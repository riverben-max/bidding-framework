<template>
  <div class="detail">
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/bid/list' }">动态列表页</el-breadcrumb-item>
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

    <div class="attachment-section">
      <h3>附件下载：</h3>
      <div v-if="formattedAttachments.length > 0">
        <div class="files" v-for="item in formattedAttachments" :key="item.id">
          <div class="file-row">
            <span style="margin-right: 20px;">{{ item.fileName }}</span>
            <el-button link type="success" @click="downloadFile(item.fileName)">点击下载</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getBidding } from '../../api/bid/bidding';
import axios from 'axios';
import { ElMessage } from 'element-plus';

const route = useRoute()


const detailData = ref({})

const formattedAttachments = computed(() => {
  const list = detailData.value.bidBiddingFilesList
  if (!list || !Array.isArray(list)) {
    return []
  }
  return list.filter(item => item && item.fileName)
})

const getDetail = async (id) => {
  const res = await getBidding(id)
  console.log(res)
  if (res && res.data) {
    detailData.value = res.data
  }

}

const downloadFile = (fileName)=>{
  axios({
    method:'get',
    url:import.meta.env.VITE_APP_BASE_API + '/procurement/downloadFile',
    params:{ fileName },
    responseType:'blob'
  }).then(res => {
    if(!res.data) return
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)
  }).catch(err =>{
    console.error('下载错误:',err)
    ElMessage.error('下载失败，请检查文件是否存在')
  })
}
onMounted(() => {
  const id = route.query.id
  if(!id){
    ElMessage.error('id参数错误')
    return
  }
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
  padding: 40px;
  /* 增加整体内边距，像一张A4纸 */
  background-color: #fff;
  min-height: 800px;
  max-width: 1000px;
  /* 限制最大宽度，阅读体验更好 */
  margin: 20px auto;
  /* 居中显示 */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  /* 加一点阴影，更有质感 */
}

/* 标题样式优化 */
.title {
  font-size: 28px;
  font-family: "SimHei", "Heiti SC", sans-serif;
  /* 标题用黑体更正式 */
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
  border-bottom: 1px solid #eee;
  /* 加条分割线 */
  padding-bottom: 20px;
}

/* ★★★ 正文排版核心代码 ★★★ */
.bidContent {
  font-family: "FangSong", "仿宋", "STFangsong", serif;
  /* 公文标准字体：仿宋 */
  font-size: 18px;
  /* 字号稍微大一点，更庄重 */
  line-height: 1.8;
  /* 黄金行高，阅读不累 */
  color: #333;
  padding: 0 20px;
  text-align: justify;
  /* 两端对齐，消除右边参差不齐 */
}

/* 针对 v-html 内部元素的深度样式 */
.bidContent :deep(p) {
  margin-bottom: 1.5em;
  /* 段落间距 */
  text-indent: 2em;
  /* 首行缩进两个字（中文文档标准） */
  min-height: 1.5em;
}

/* 修复富文本编辑器带来的居中类 */
.bidContent :deep(.ql-align-center) {
  text-align: center;
  text-indent: 0;
  /* 居中时取消缩进 */
}

.bidContent :deep(.ql-align-right) {
  text-align: right;
  text-indent: 0;
}

/* 列表样式 */
.bidContent :deep(ul),
.bidContent :deep(ol) {
  margin-left: 2em;
  margin-bottom: 1.5em;
}

/* 确保图片不会撑破页面 */
.bidContent :deep(img) {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 20px auto;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 附件区域微调 */
.attachment-section {
  margin-top: 60px;
  /* 离正文远一点 */
  background: #f8f9fa;
  /* 浅灰色背景 */
  padding: 20px;
  border-radius: 4px;
  border: 1px solid #eee;
}


.file-row {
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}
</style>