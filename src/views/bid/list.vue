<template>
  <div class="list">
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>公告信息详情页</el-breadcrumb-item>
    </el-breadcrumb>
    <div>
      <el-table :header-cell-style="{ background: '#f5f7fa', height: '40px', color: '#515a6e', fontSize: '13px' }"
        :data="infoList" @row-click="handleTableRow" style="width: 100%">
        <el-table-column type="index" label="序号" width="150" />
        <el-table-column prop="bidTitle" label="招投标标题" width="auto" />
        <el-table-column prop="bidPublishDatetime" label="发布时间">
          <template #default="scope">
            <span>{{ parseTime(scope.row.bidPublishDatetime, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination :total="total" :page.sync="listQuery.pageNum" :limit.sync="listQuery.pageSize"
        @pagination="getList" />
    </div>
  </div>
</template>
<script>

import { listBidding } from '@/api/bid/Bidding'
import { parseTime } from '@/utils/neu'
export default {
  name: 'List',
  data() {
    return {
      infoList: [],
      total: 0,
      listQuery: {
        pageNum: 1,
        pageSize: 10,
        category: 1
      },
      category: 1
    }
  },
  created() {
    this.category = this.$route.query.category;
    this.getList();
  },
  methods: {
    getList() {
      this.listQuery.category = this.category;
      listBidding(this.listQuery).then(res => {
        console.log(res)
        this.infoList = res.rows
        this.total = res.total
      })
    },
    handleTableRow(row) {
      // 调试大法：先打印出来看看这一行数据长什么样！
      console.log("当前点击的行数据：", row);

      // 1. 优先尝试取 bidId，如果没有再取 id
      // (竞赛坑点：有时候列表返的是 bidId，详情返的是 id)
      const targetId = row.bidId || row.id;

      if (!targetId) {
        this.$message.error("获取ID失败，请检查控制台打印的数据字段名！");
        return;
      }

      // 2. 跳转并携带参数
      this.$router.push({
        path: '/bid/detail',
        query: { id: targetId } // 这里的 key 'id' 对应详情页 this.$route.query.id
      });
    },
  }
}
</script>
<style></style>