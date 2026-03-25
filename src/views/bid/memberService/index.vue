<template>
  <div class="member-service-container">
    <div class="banner">
      <h2>会员服务中心</h2>
      <p>尊享多项特权，助力企业腾飞</p>
    </div>

    <!-- Product Display -->
    <div class="products-wrapper">
      <el-row :gutter="40" justify="center">
        <el-col :span="6" v-for="(product, index) in products" :key="product.id">
          <div class="product-card">
            <!-- 上部：名称与价格 -->
            <div class="product-header" :class="'bg-' + (index % 3)">
              <h3 class="product-name">{{ product.name }}</h3>
              <div class="product-price">
                <span class="currency">¥</span>
                <span class="amount">{{ product.price }}</span>
                <span class="unit">/{{ product.duration }}</span>
              </div>
            </div>
            <!-- 中部：特权 -->
            <div class="product-privileges">
              <div class="privilege-title">会员特权</div>
              <ul class="privilege-list">
                <li v-for="(priv, idx) in formatPrivileges(product.privileges)" :key="idx">
                  {{ priv }}
                </li>
              </ul>
            </div>
            <!-- 下部：按钮 -->
            <div class="product-footer">
              <el-button type="primary" class="buy-btn" round @click="goToBuy(product)">立即购买</el-button>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <router-link to="/member/rights" class="rights-link">查看产品权益对比</router-link>
    </div>

    <!-- AI Chat Floating Button -->
    <ai-chat />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { listMemberProduct } from '@/api/bid/memberProduct'
import AiChat from './AiChat.vue'

const router = useRouter()
const products = ref([])

onMounted(() => {
  fetchProducts()
})

const fetchProducts = () => {
  listMemberProduct({}).then(res => {
    products.value = res.rows || []
  })
}

const formatPrivileges = (privs) => {
  if (!privs) return []
  return privs.split('\n').filter(p => p.trim() !== '')
}

const goToBuy = (product) => {
  router.push({ path: '/member/buy', query: { id: product.id } })
}
</script>

<style scoped lang="scss">
.member-service-container {
  min-height: calc(100vh - 120px);
  background: #f7f9fa;
  padding-bottom: 50px;
}
.banner {
  height: 200px;
  background: linear-gradient(135deg, #2b5876 0%, #4e4376 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  h2 { font-size: 36px; margin-bottom: 10px; }
  p { font-size: 18px; opacity: 0.8; }
}

.products-wrapper {
  max-width: 1200px;
  margin: -50px auto 0;
  padding: 0 20px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
  overflow: hidden;
  transition: transform 0.3s;
  display: flex;
  flex-direction: column;
  height: 100%;
}
.product-card:hover {
  transform: translateY(-10px);
}

.product-header {
  padding: 30px 20px;
  color: #fff;
  text-align: center;
  position: relative;
  &.bg-0 { background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); }
  &.bg-1 { background: linear-gradient(135deg, #F2994A 0%, #F2C94C 100%); }
  &.bg-2 { background: linear-gradient(135deg, #EB5757 0%, #000000 100%); }
  
  .product-name {
    font-size: 24px;
    margin: 0 0 15px;
    font-weight: bold;
  }
  .product-price {
    .currency { font-size: 20px; }
    .amount { font-size: 40px; font-weight: bold; }
    .unit { font-size: 16px; opacity: 0.8; }
  }
}

.product-privileges {
  padding: 30px 20px;
  flex: 1;
  .privilege-title {
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-bottom: 20px;
    text-align: center;
  }
  .privilege-list {
    list-style: none;
    padding: 0;
    margin: 0;
    li {
      color: #666;
      line-height: 2;
      font-size: 14px;
      margin-bottom: 10px;
    }
  }
}

.product-footer {
  padding: 20px;
  text-align: center;
  border-top: 1px solid #eee;
  .buy-btn {
    width: 80%;
    font-size: 16px;
    padding: 12px 0;
  }
}

.rights-link {
  color: #13B69F;
  text-decoration: underline;
  font-size: 16px;
}
</style>
