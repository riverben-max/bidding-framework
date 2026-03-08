<template>
  <div class="home-page">
    <div class="banner">
      <swiper class="swiper-container" :modules="modules" :loop="true"
        :autoplay="{ delay: 3000, disableOnInteraction: false }" :pagination="{ clickable: true }">
        <swiper-slide>
          <img class="banner-img" src="@/assets/images/banner1.png">
        </swiper-slide>
        <swiper-slide>
          <img class="banner-img" src="@/assets/images/banner2.png">
        </swiper-slide>
        <swiper-slide>
          <img class="banner-img" src="@/assets/images/banner3.png">
        </swiper-slide>

      </swiper>
    </div>

    <div class="content">
      <el-row :gutter="20" class="section-row">
        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="hover" class="section-card left-card">
            <template #header>
              <div class="section-header">
                <span class="section-title">招标预告</span>
                <span class="section-more" @click="goToMore(1)">更多 >></span>
              </div>
            </template>

            <div class="section-body">
              <ul class="bid-list">
                <li v-for="item in previewList" :key="item.id" class="bid-item" @click="goToDetail(item,1)">
                  <div class="bid-title text-ellipsis" :title="item.bidTitle">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.createTime) }}</div>
                </li>
              </ul>
              <div v-if="previewList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="hover" class="section-card left-card">
            <template #header>
              <div class="section-header">
                <span class="section-title">招标公告</span>
                <span class="section-more" @click="goToMore(2)">更多 >></span>
              </div>
            </template>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="item in noticeList" :key="item.id" class="bid-item" @click="goToDetail(item, 2)">
                  <div class="bid-title text-ellipsis" :title="item.bidTitle">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.createTime) }}</div>
                </li>
              </ul>
              <div v-if="noticeList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="hover" class="section-card left-card">
            <template #header>
              <div class="section-header">
                <span class="section-title">中标公告</span>
                <span class="section-more" @click="goToMore(3)">更多 >></span>
              </div>
            </template>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="item in winningList" :key="item.id" class="bid-item" @click="goToDetail(item,3)">
                  <div class="bid-title text-ellipsis" :title="item.bidTitle">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.createTime) }}</div>
                </li>
              </ul>
              <div v-if="winningList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="hover" class="section-card left-card">
            <template #header>
              <div class="section-header">
                <span class="section-title">企业采购</span>
                <span class="section-more" @click="goToMore(4)">更多 >></span>
              </div>
            </template>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="item in enterpriseList" :key="item.id" class="bid-item" @click="goToDetail(item,4)">
                  <div class="bid-title text-ellipsis" :title="item.bidTitle">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ item.bidPublishDatetime }}</div>
                </li>
              </ul>
              <div v-if="enterpriseList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

      </el-row>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { listBidding } from '@/api/bid/bidding'
import { useRouter } from 'vue-router';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const modules = [Autoplay, Pagination, Navigation]

const previewList = ref([])
const noticeList = ref([])
const winningList = ref([])
const enterpriseList = ref([])

const router = useRouter()

const goToMore = (type) => {
  router.push({
    path: 'bid/list',
    query: { category: type }
  })
}

const formatDate = (time) => {
  if (!time) return ''
  return String(time).substring(0, 10)
}

const goToDetail = (item, category) => {
  const targetId = item.id || item.bidId
  if (!targetId) return

  router.push({
    path: 'bid/detail',
    query: { id: targetId, category: category }
  })
}

const getData = async (categoryId, targetRef) => {
  try {
    const res = await listBidding({
      pageNum: 1,
      pageSize: 5,
      category: categoryId
    })
    if (res && res.rows) {
      targetRef.value = res.rows
    }
  } catch (error) {
    console.error(`加载分类 ${categoryId} 失败`, error)
  }

}

onMounted(() => {
  getData(1, previewList)
  getData(2, noticeList)
  getData(3, winningList)
  getData(4, enterpriseList)
})

</script>

<style scoped>
/* 你的 CSS 样式，我保持不变，并微调了一些间距 */
.home-page {
  --bg: #f5f7fa;
  --card-radius: 10px;
  --primary: #009688;
  --primary-2: #17b4aa;
  --text: #333;
  --muted: #999;
  --border: #f0f0f0;

  background-color: var(--bg);
  min-height: 100%;
}

.banner {
  position: relative;
  margin-top: 30px;
  padding: 0;
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  height: 220px;
  overflow: hidden;
  border-radius: var(--card-radius);
}

.swiper-container {
  width: 100%;
  height: 100%;
}

.banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.content {
  max-width: 1200px;
  margin: 20px auto 40px;
}

.el-row {

  margin-top: 16px;
}

.el-row:last-child {
  margin-bottom: 0;
}

.el-col {
  margin-bottom: 20px;
  border-radius: 4px;
}

.section-card {
  border-radius: var(--card-radius);
  overflow: hidden;
  min-height: 480px;
  /* 保持卡片高度一致 */
  height: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
}

.left-card {
  background: linear-gradient(135deg, #f7fbff, #ffffff);
}

.right-card {
  background: linear-gradient(135deg, #f4fffc, #ffffff);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 15px 20px 0;
  /* 增加一点内边距 */
}

.section-body {
  flex: 1;
  overflow: auto;
  padding: 0 10px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--primary);
}

.section-more {
  font-size: 13px;
  color: var(--muted);
  cursor: pointer;
}

.section-more:hover {
  color: var(--primary);
}

.bid-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.bid-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 10px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
  color: var(--text);
  cursor: pointer;
  transition: all 0.2s;
}

.bid-item:hover {
  background-color: rgba(0, 0, 0, 0.02);
  color: var(--primary);
}

.bid-title {
  flex: 1;
  text-align: left;
  padding-right: 15px;
}

.bid-date {
  flex-shrink: 0;
  width: 100px;
  text-align: right;
  color: var(--muted);
  font-size: 13px;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.empty-tip {
  text-align: center;
  color: #999;
  padding: 40px 0;
  font-size: 14px;
}

@media (max-width: 768px) {
  .banner {
    width: 94%;
    height: 140px;
  }

  .content {
    padding: 0 10px;
  }

  .section-card {
    min-height: 300px;
  }
}
</style>