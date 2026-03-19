<template>
    <div class="content">
        <el-table :data="biddingList" style="width: 100%;">
            <el-table-column type="index" label="序号" width="80px" />
            <el-table-column prop="bidTitle" label="项目名称">
                <template #default="scope">
                    <a :href="'/bid/detail?id=' + scope.row.id" target="_blank">
                        {{ scope.row.bidTitle }}
                    </a>
                </template>
            </el-table-column>
            <el-table-column prop="endDate" label="投标结束时间" width="180" />
            <el-table-column label="操作" width="120px" align="center">
                <template #default="scope">
                    <el-button v-if="scope.row.endDate" type="primary" @click="handleSignUp(scope.row)"
                        size="small">报名</el-button>
                    <el-button v-else type="info" disabled size="small">报名</el-button>
                </template>
            </el-table-column>
        </el-table>

        <!-- 分页组件（Pagination 已在 main.js 全局注册，直接用） -->
        <pagination :total="total" v-model:page="listQuery.pageNum" v-model:limit="listQuery.pageSize"
            @pagination="getList" />

        <el-dialog v-model="dialogVersion" title="确认报名" width="400px">

            <p>确认要报名参与该投标项目吗？</p>
            <p v-if="currentList">{{ currentList.bidTitle }}</p>
            <template #footer>
                <el-button @click="cancelSignUp">取消</el-button>
                <el-button type="primary" @click="confirmSignUp">确认</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { listBidding } from '@/api/bid/bidding';
import { getEnterprise } from '@/api/bid/enterprise';
import { ElMessage } from 'element-plus';
import { addEnterpriseBidding } from '@/api/bid/enterpriseBidding'


const biddingList = ref([])
const total = ref(0)
const listQuery = ref({
    pageNum: 1,
    pageSize: 10
})
const currentList = ref(null)
const dialogVersion = ref(false)

const getList = async () => {
    const res = await listBidding(listQuery.value)
    console.log(res);

    biddingList.value = res.rows
    total.value = res.total
}

const handleSignUp = (row) => {
    currentList.value = row
    dialogVersion.value = true
}

const cancelSignUp = () => {
    dialogVersion.value = false
    currentList.value = null
}

const confirmSignUp = async () => {
    const res = await getEnterprise()
    console.log(res);

    const enterprise = res.data
    if (!enterprise || !enterprise.id) {
        ElMessage.error('未找到企业信息')
        return
    }
    await addEnterpriseBidding({
        bidId: currentList.value.id,
        enterpriseId: enterprise.id
    })
    ElMessage.success('报名成功')
    dialogVersion.value = false
    getList()
}

onMounted(() => {
    getList()
})
</script>

<style scoped>
.content {
    background-color: #fff;
    border-radius: 10px;
    width: 90%;
    padding: 20px;
    margin-left: 20px;
}

@media screen and (max-width: 540px) {
    .content {
        margin-left: 15px;
        padding: 10px;
    }
}

:deep(.pagination-container) {
    margin: 0;
}

:deep(.el-pagination) {
    float: right;
}
</style>
