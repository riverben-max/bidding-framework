<template>
  <div class="rights-container">
    <div class="page-title">会员权益对比</div>

    <div class="table-wrapper">
      <table class="rights-table">
        <thead>
          <tr>
            <th width="15%">服务类别</th>
            <th width="25%">服务项目</th>
            <th width="20%">
              <div class="vip-col">
                <div class="v-name">VIP1</div>
                <div class="v-price">4999元/年</div>
                <el-button type="primary" size="small" @click="goToBuy(1)">【立即购买】</el-button>
              </div>
            </th>
            <th width="20%">
              <div class="vip-col">
                <div class="v-name">VIP2</div>
                <div class="v-price">5999元/年</div>
                <el-button type="primary" size="small" @click="goToBuy(2)">【立即购买】</el-button>
              </div>
            </th>
            <th width="20%">
              <div class="vip-col">
                <div class="v-name">VIP3</div>
                <div class="v-price">6999元/年</div>
                <el-button type="primary" size="small" @click="goToBuy(3)">【立即购买】</el-button>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <!-- 信息服务 -->
          <tr>
            <td rowspan="2" class="category">信息服务</td>
            <td>信息推送服务 (短信订阅)</td>
            <td class="cross">×</td>
            <td class="cross">×</td>
            <td class="check">√</td>
          </tr>
          <tr>
            <td>短信推送</td>
            <td class="check">√</td>
            <td class="check">√</td>
            <td class="check">√</td>
          </tr>
          <!-- 客服服务 -->
          <tr>
            <td rowspan="2" class="category">客服服务</td>
            <td>专属服务 (专属人工客服)</td>
            <td class="check">√</td>
            <td class="check">√</td>
            <td class="check">√</td>
          </tr>
          <tr>
            <td>电脑远程服务</td>
            <td class="val">12次</td>
            <td class="val">18次</td>
            <td class="val">24次</td>
          </tr>
          <!-- 增值服务 -->
          <tr>
            <td rowspan="3" class="category">增值服务</td>
            <td>数字证书服务 (证书办理)</td>
            <td class="check">√</td>
            <td class="check">√</td>
            <td class="check">√</td>
          </tr>
          <tr>
            <td>商业信息服务 (信用信息报告)</td>
            <td class="cross">×</td>
            <td class="cross">×</td>
            <td class="check">√</td>
          </tr>
          <tr>
            <td>咨询评估报告</td>
            <td class="check">√</td>
            <td class="check">√</td>
            <td class="check">√</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToBuy = (level) => {
  // Mock hardcoded mapping to product id; in reality, we would query listMemberProduct
  // Assume VIP1 id is 1, VIP2 id is 2, VIP3 id is 3 based on initialization script
  router.push({ path: '/member/buy', query: { id: level } })
}
</script>

<style scoped lang="scss">
.rights-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 80px;
}

.page-title {
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.table-wrapper {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  border: 1px solid #ebeef5;
}

.rights-table {
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    border: 1px solid #ebeef5;
    padding: 15px;
    text-align: center;
    vertical-align: middle;
  }

  th {
    background: #fafafa;

    .vip-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;

      .v-name {
        font-size: 18px;
        font-weight: bold;
        color: #333;
      }

      .v-price {
        font-size: 14px;
        color: #004a3f;
        margin-bottom: 5px;
      }
    }
  }

  td {
    font-size: 15px;
    color: #606266;

    &.category {
      background: #fdfdfd;
      font-weight: bold;
      color: #333;
    }

    &.check {
      color: #13B69F;
      font-weight: bold;
      font-size: 18px;
    }

    &.cross {
      color: #999;
      font-size: 18px;
    }

    &.val {
      font-weight: bold;
      color: #333;
    }
  }
}
</style>
