<template>
  <div class="home-page">
    <div class="banner">
      <swiper class="swiper-container" :modules="modules" :slides-per-view="1" :space-between="0" :loop="true"
        :autoplay="{ delay: 3000, disableOnInteraction: false }" :pagination="{ clickable: true }" :navigation="true">
        <swiper-slide>
          <img class="banner-img" src="@/assets/images/banner1.png" />
        </swiper-slide>
        <swiper-slide>
          <img class="banner-img" src="@/assets/images/banner2.png" />
        </swiper-slide>
        <swiper-slide>
          <img class="banner-img" src="@/assets/images/banner3.png" />
        </swiper-slide>
      </swiper>
    </div>

    <div class="content">
      <el-row :gutter="20" >

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="never" class="section-card left-card">
            <div class="section-header">
              <div class="section-title">招标预告</div>
              <div class="section-more" @click="goToMore(1)">更多 &gt;&gt;</div>
            </div>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="(item, index) in previewList" :key="index" class="bid-item" @click="goToDetail(item)">
                  <div class="bid-title text-ellipsis" :title="item.title">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.createTime) }}</div>
                </li>
              </ul>
              <div v-if="previewList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="never" class="section-card right-card">
            <div class="section-header">
              <div class="section-title">招标公告</div>
              <div class="section-more" @click="goToMore(2)">更多 &gt;&gt;</div>
            </div>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="(item, index) in noticeList" :key="index" class="bid-item" @click="goToDetail(item)">
                  <div class="bid-title text-ellipsis" :title="item.title">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.createTime) }}</div>
                </li>
              </ul>
              <div v-if="noticeList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="never" class="section-card left-card">
            <div class="section-header">
              <div class="section-title">中标公告</div>
              <div class="section-more" @click="goToMore(3)">更多 &gt;&gt;</div>
            </div>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="(item, index) in winningList" :key="index" class="bid-item" @click="goToDetail(item)">
                  <div class="bid-title text-ellipsis" :title="item.title">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.createTime) }}</div>
                </li>
              </ul>
              <div v-if="winningList.length === 0" class="empty-tip">暂无数据</div>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12">
          <el-card shadow="never" class="section-card right-card">
            <div class="section-header">
              <div class="section-title">企业采购</div>
              <div class="section-more" @click="goToMore(4)">更多 &gt;&gt;</div>
            </div>
            <div class="section-body">
              <ul class="bid-list">
                <li v-for="(item, index) in enterpriseList" :key="index" class="bid-item" @click="goToDetail(item)">
                  <div class="bid-title text-ellipsis" :title="item.title">{{ item.bidTitle }}</div>
                  <div class="bid-date">{{ formatDate(item.bidPublishDatetime) }}</div>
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
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
// 1. 引入接口//服务员接口
import { listBidding } from '@/api/bid/Bidding'

// 2. 引入 Swiper 相关组件和样式 (首页必须)
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const router = useRouter()
// 定义 Swiper 模块
const modules = [Autoplay, Pagination, Navigation]

// 3. 定义 4 个板块的数据变量
const previewList = ref([])    // 预告 (cat=1)
const noticeList = ref([])     // 公告 (cat=2)
const winningList = ref([])    // 中标 (cat=3)
const enterpriseList = ref([]) // 采购 (cat=4)

/**
 * 通用获取数据方法
 * targetRef：就是你传进去的那个空篮子（previewList 等）。

为什么要这样写：为了**“偷懒”**。
不用写 4 遍重复的逻辑。
利用 JavaScript 的引用传递特性，让函数可以直接修改外面的变量。
保持代码整洁、易维护。如果以后接口变了（比如 res.rows 变成了 res.data.list），你只需要改 fetchData 这一个地方，4 个板块就全都修好了。
 * @param {Number} categoryId 分类ID
 * @param {Ref} targetRef 对应的响应式变量
 */
const fetchData = async (categoryId, targetRef) => {
  const query = {
    pageNum: 1,
    pageSize: 5, // 首页只显示前5条
    category: categoryId
  }
  try {
    //等待服务员去后端获取数据
    const res = await listBidding(query)
    console.log(res)
    // res 就是后端端上来的“盘子”
    if (res && res.rows) {
      // 把盘子里的菜（res.rows）倒进我们的碗（targetRef.value）里
      targetRef.value = res.rows
    }
  } catch (error) {
    console.error(`加载分类 ${categoryId} 失败`, error)
  }
}

// 4. 页面挂载时，同时请求4个接口
onMounted(() => {
  fetchData(1, previewList)
  fetchData(2, noticeList)
  fetchData(3, winningList)
  fetchData(4, enterpriseList)
})

// 5. 跳转到详情页
const goToDetail = (item) => {
  // 兼容逻辑：有的接口返 id，有的返 bidId
  const targetId = item.bidId || item.id
  if (!targetId) return

  router.push({
    path: '/bid/detail',
    query: { id: targetId }
  })
}

// 6. 点击“更多”，跳转到列表页
const goToMore = (type) => {
  router.push({
    path: '/bid/list',
    query: { category: type }
  })
}

// 7. 时间格式化
const formatDate = (time) => {
  if (!time) return ''
  // 截取前10位: 2023-05-20
  return time.replace('T', ' ').substring(0, 10)
}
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

.section-row {
  margin-top: 16px;
  align-items: stretch;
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