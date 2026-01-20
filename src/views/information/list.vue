<template>
 <div class="list">
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>动态列表页</el-breadcrumb-item>
   </el-breadcrumb>
   <div>
    <el-table 
      :header-cell-style="{ background: '#f5f7fa',height: '40px',color: '#515a6e',fontSize: '13px' }"
      :data="infoList" 
      @row-click="handleTableRow"

      style="width: 100%">
    <el-table-column type="index" label="序号" width="150" />
    <el-table-column prop="title" label="标题" width="auto" />
    <el-table-column prop="createTime" label="发布时间" >
      <template #default="scope">
        <span>{{ parseTime(scope.row.createTime,'{y}-{m}-{d}') }}</span>
      </template>
    </el-table-column>
  </el-table>
  <pagination
    :total="total"
    :page.sync="listQuery.pageNum"
    :limit.sync="listQuery.pageSize"
    @pagination="getList" />
  </div>
</div>
</template>
<script>
import { listInformation } from '@/api/bid/information'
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
      }
    }
  },
    created() {
      this.getList()
    },
    methods: {
      getList() {
        listInformation(this.listQuery).then(res => {
          console.log(res)
          this.infoList = res.rows
          this.total = res.total
        })
      },
      handleTableRow(row) {
        this.$router.push({ path: '/info/detail', query: { id: row.id }})
      },
    }
  }
</script>
<style>
</style>
