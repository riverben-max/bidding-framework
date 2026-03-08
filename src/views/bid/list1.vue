<template>
  <div class="list">
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>公告信息详情页</el-breadcrumb-item>
    </el-breadcrumb>
    <div class="content">
      <el-table
        :header-cell-style="{ background: '#f5f7fa', height: '40px', color: '#515a6e', fontSize: '13px' }"
        :data="infoList"
        @row-click="handleTableRow"
        style="width: 100%"
      >
        <el-table-column type="index" label="序号" width="150" />
        <el-table-column prop="bidTitle" label="招投标标题" min-width="260" />
        <el-table-column prop="bidPublishDatetime" label="发布时间">
          <template #default="scope">
            <span>{{ parseTime(scope.row.bidPublishDatetime, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        :total="total"
        v-model:page="listQuery.pageNum"
        v-model:limit="listQuery.pageSize"
        @pagination="getList"
      />
    </div>
  </div>
</template>
<script setup>
import { reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { listBidding } from '@/api/bid/bidding'
import { parseTime } from '@/utils/neu'

const route = useRoute()
const router = useRouter()

const infoList = ref([])
const total = ref(0)
const listQuery = reactive({
  pageNum: 1,
  pageSize: 10,
  category: 1
})

async function getList() {
  listQuery.category = Number(route.query.category || 1)
  try {
    const res = await listBidding(listQuery)
    infoList.value = res.rows || []
    total.value = res.total || 0
  } catch (error) {
    console.error('获取招投标列表失败:', error)
    ElMessage.error('获取列表失败，请稍后重试')
  }
}

function handleTableRow(row) {
  const targetId = row.bidId || row.id
  if (!targetId) {
    ElMessage.error('获取ID失败，请检查接口返回字段')
    return
  }
  router.push({
    path: '/bid/detail',
    query: { id: targetId }
  })
}

watch(
  () => route.query.category,
  () => {
    listQuery.pageNum = 1
    getList()
  },
  { immediate: true }
)
</script>
<style scoped>
.list {
  padding: 20px 24px;
}

.breadcrumb {
  margin-bottom: 16px;
  font-size: 14px;
  line-height: 1;
}

.content {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 10px;
  padding: 16px 16px 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.content :deep(.el-table) {
  border-radius: 8px;
  overflow: hidden;
}

.content :deep(.el-table th.el-table__cell) {
  font-weight: 600;
}

.content :deep(.el-table__row) {
  cursor: pointer;
}

.content :deep(.el-table__row:hover > td.el-table__cell) {
  background-color: #f5fbff;
}

.content :deep(.el-table .cell) {
  line-height: 22px;
}

.content :deep(.pagination-container) {
  padding: 18px 0 10px;
}

.content :deep(.el-pagination) {
  justify-content: flex-end;
}

@media screen and (max-width: 768px) {
  .list {
    padding: 12px;
  }

  .content {
    padding: 12px 10px 6px;
    border-radius: 8px;
  }

  .content :deep(.el-pagination) {
    justify-content: center;
  }
}
</style>
