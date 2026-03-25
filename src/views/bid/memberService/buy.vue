<template>
  <div class="buy-container">
    <div class="page-title">会员购买</div>
    
    <!-- 头部产品Tabs -->
    <div class="product-tabs">
      <el-row :gutter="20" justify="center">
        <el-col :span="6" v-for="item in products" :key="item.id">
          <div 
            class="tab-card" 
            :class="{ 'is-active': activeProductId === item.id }"
            @click="handleSelect(item)"
          >
            <div class="tab-name">{{ item.name }}</div>
            <div class="tab-price">¥{{ item.price }}/{{ item.duration }}</div>
            <div class="tab-tip">温馨提示: 到期后不会自动续费</div>
          </div>
        </el-col>
      </el-row>
    </div>

    <div class="content-wrapper" v-if="activeProduct">
      <!-- 会员特权 -->
      <div class="section-title">会员特权</div>
      <div class="privilege-box">
        <el-row :gutter="20">
          <el-col :span="8" v-for="(priv, idx) in formatPrivileges(activeProduct.privileges)" :key="idx">
            <div class="privilege-item">
              <el-icon class="priv-icon"><StarFilled /></el-icon>
              <span>{{ priv }}</span>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- 支付方式 -->
      <div class="section-title">支付方式</div>
      <div class="payment-box">
        <div class="pay-method" :class="{ 'selected': payType === 'alipay' }" @click="payType = 'alipay'">
          <img src="@/assets/images/profile.jpg" alt="alipay" class="pay-logo" style="width: 30px; height: 30px;" /> <!-- Mock icon since no true alipay icon is available -->
          <span>支付宝付款</span>
        </div>
        <div class="pay-method" :class="{ 'selected': payType === 'wechat' }" @click="payType = 'wechat'">
          <img src="@/assets/logo/logoImg.png" alt="wechat" class="pay-logo" style="width: 30px; height: 30px;" />
          <span>微信付款</span>
        </div>
      </div>
      
      <div class="action-box">
        <el-button type="primary" size="large" class="pay-btn" @click="handlePay">
          确认支付 (¥{{ activeProduct.price }})
        </el-button>
      </div>

      <!-- 销售记录 -->
      <div class="section-title">最新产品销售记录</div>
      <div class="record-box">
        <el-table :data="salesRecords" style="width: 100%" stripe>
          <el-table-column label="企业名称">
            <template #default="scope">
              {{ maskEnterpriseName(scope.row.enterpriseName) }}
            </template>
          </el-table-column>
          <el-table-column prop="productName" label="产品名称" />
          <el-table-column prop="purchaseTime" label="购买时间" />
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { listMemberProduct } from '@/api/bid/memberProduct'
import { listMemberRecord, addMemberRecord } from '@/api/bid/memberRecord'
import { ElMessage } from 'element-plus'

const route = useRoute()
const products = ref([])
const activeProductId = ref(null)
const payType = ref('alipay')
const salesRecords = ref([])

onMounted(() => {
  fetchProducts()
  fetchRecords()
})

const fetchProducts = () => {
  listMemberProduct({}).then(res => {
    products.value = res.rows || []
    if (products.value.length > 0) {
      const routeId = Number(route.query.id)
      const target = products.value.find(p => p.id === routeId)
      activeProductId.value = target ? target.id : products.value[0].id
    }
  })
}

const fetchRecords = () => {
  listMemberRecord({ pageNum: 1, pageSize: 10 }).then(res => {
    salesRecords.value = res.rows || []
  })
}

const activeProduct = computed(() => {
  return products.value.find(p => p.id === activeProductId.value)
})

const formatPrivileges = (privs) => {
  if (!privs) return []
  return privs.split('\n').filter(p => p.trim() !== '')
}

const handleSelect = (item) => {
  activeProductId.value = item.id
}

const handlePay = () => {
  addMemberRecord({
    enterpriseName: '当前登录企业名称测试', // Normally fetched from user context
    productName: activeProduct.value.name
  }).then(res => {
    ElMessage.success('购买成功！')
    fetchRecords()
  })
}

const maskEnterpriseName = (name) => {
  if (!name) return ''
  if (name.length <= 3) return name + '********'
  return name.substring(0, 3) + '********'
}
</script>

<style scoped lang="scss">
.buy-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}
.page-title {
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
}

.product-tabs {
  margin-bottom: 40px;
  
  .tab-card {
    background: #fff;
    border: 2px solid #e1e6eb;
    border-radius: 12px;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    transition: all 0.3s;
    
    &:hover { border-color: #a3d9d3; }
    
    &.is-active {
      border-color: #13B69F; /* 深绿色边框 */
      background: #f4fcfa;
    }
    
    .tab-name { font-size: 20px; font-weight: bold; color: #333; margin-bottom: 10px; }
    .tab-price { font-size: 24px; color: #EB5757; font-weight: bold; margin-bottom: 15px; }
    .tab-tip { font-size: 12px; color: #999; }
  }
}

.content-wrapper {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
}

.section-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 30px 0 20px;
  border-left: 4px solid #13B69F;
  padding-left: 10px;
  &:first-child { margin-top: 0; }
}

.privilege-box {
  background: #fafafa;
  padding: 20px;
  border-radius: 8px;
  
  .privilege-item {
    display: flex;
    align-items: center;
    padding: 10px 0;
    color: #555;
    font-size: 15px;
    
    .priv-icon {
      color: #F2C94C;
      margin-right: 10px;
      font-size: 20px;
    }
  }
}

.payment-box {
  display: flex;
  gap: 20px;
  
  .pay-method {
    display: flex;
    align-items: center;
    padding: 15px 30px;
    border: 1px solid #ddd;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    
    .pay-logo { margin-right: 15px; }
    span { font-size: 16px; font-weight: 500; }
    
    &:hover { border-color: #13B69F; }
    &.selected {
      border-color: #13B69F;
      background: #f4fcfa;
      position: relative;
      &::after {
        content: "✓";
        position: absolute;
        right: 10px;
        top: 10px;
        color: #13B69F;
        font-weight: bold;
      }
    }
  }
}

.action-box {
  margin: 40px 0;
  text-align: center;
  
  .pay-btn {
    width: 300px;
    font-size: 18px;
    height: 50px;
    background-color: #13B69F;
    border-color: #13B69F;
  }
}

.record-box {
  margin-top: 20px;
}
</style>
