<template>
  <div class="detail">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }">主页</el-breadcrumb-item>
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
        <span>{{ item.fileName }}</span>
        <a :href="'http://localhost:9090/profile/upload/' + item.fileName">点击下载</a>
      </div>
    </div>
    <div v-else>
      <el-empty description="暂无相关附件" :image-size="60" />
    </div>
  </div>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getBidding } from '../../api/bid/bidding';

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