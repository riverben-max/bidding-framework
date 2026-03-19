<template>
  <div class="detail">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }">homepage</el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/list/bid' }">动态列表页</el-breadcrumb-item>
      <el-breadcrumb-item>动态详情</el-breadcrumb-item>
    </el-breadcrumb>
    <h2>{{ detailData.bidTitle }}</h2>
    <div class="publisher">
      <span style="color: #999;">发布企业：{{ detailData.bidPublisher }}</span>
      <span style="color: #999;">发布时间：{{ detailData.updateTime }}</span>
    </div>
    <div class="bidContent" v-html="detailData.bidContent"></div>
    <h3>附件下载</h3>
    <div v-if="FilesList.length > 0">
      <div v-for="item in FilesList" :key="item.id">
        <el-icon>
          <Document />
        </el-icon>
        <span>{{ item.fileName }}</span>
        <el-button type="success" @click="download(item.fileName)">点击下载</el-button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getBidding } from '../../api/bid/bidding';
import { downloadBidFile } from '../../api/bid/files';
import { ElMessage } from 'element-plus';

const route = useRoute()
const detailData = ref({})

const getData = async (id) => {
  const res = await getBidding(id)
  if (!res || !res.data) return
  detailData.value = res.data
}

const FilesList = computed(() => {
  const list = detailData.value.bidBiddingFilesList
  if (!list || !Array.isArray(list)) return []
  return list.filter(item => item && item.fileName)
})

const download = async (fileName) => {
  try {
    const data = downloadBidFile(fileName)
    if (!data) return
    const url = window.URL.createObjectURL(new Blob([data]))

    const link = document.createElement('a')
    link.href = url
    link.download = fileName

    document.body.appendChild(link)
    link.click()

    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)

    ElMessage.success("开始下载")
  } catch (e) {
    ElMessage.error('下载失败')
  }
}

onMounted(() => {
  const id = route.query.id
  if (!id) return
  getData(id)
})

</script>
<style scoped>
.detail {
  padding: 40px;
  min-height: 800px;
  max-width: 1000px;
  background-color: #fff;
  margin: 20px auto;
}

span {
  margin-right: 20px;
}

.bidContent {
  font-family: 'Courier New', Courier, monospace;
  font-size: 18px;
  line-height: 1.8;
  color: #333;
  text-align: justify;
}
</style>