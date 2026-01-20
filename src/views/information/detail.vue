<template>
  <div class="detail">
    <el-breadcrumb separator="/" class="breadcrumb">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item :to="{ path: '/info/list' }">动态列表页</el-breadcrumb-item>
      <el-breadcrumb-item>动态详情</el-breadcrumb-item>
    </el-breadcrumb>
    <div class="content">
      <div class="title">{{ detailData.title }}</div>
      <div class="publish">
        <span>发布企业：{{ detailData.publisher }}</span>
        <span>发布时间：{{ detailData.publishDatetime }}</span>
      </div>
    </div>
    <div class="bidContent" v-html="detailData.content"></div>
  </div>
</template>

<script>
  import { getInformation } from '@/api/bid/information'
  export default {
    name: 'Detail',
    data() {
      return {
        id: '',
        detailData: {}
      }
    },
    created() {
      this.id = this.$route.query.id
      this.getDatail(this.id)
    },
    methods: {
      getDatail(id) {
        getInformation(id).then(res => {
          console.log(res);
          this.detailData = res.data;
        })
      }
    },

  }

</script>

<style scoped>
  .detail {
    padding: 20px;
  }
  span { 
    margin-right: 20px;
  }
</style>
