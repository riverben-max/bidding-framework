<template>
  <div class="intergralList">
    <div class="navtop">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/integral/list' }">
            奥运积分详情页
          </el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/integral/deal' }">
            积分交易
          </el-breadcrumb-item>
          <el-breadcrumb-item> 用户信息 </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    <div class="main" v-infinite-scroll="load">
      <div class="mainTop">
        <div class="icon"></div>
        <span> 用户信息 </span>
      </div>
      <div class="center">
        <div class="avatar">
          <el-image
            v-if="userInfo.avatar"
            :src="getBaseUrl() + userInfo.avatar"
          />
          <el-image v-else src="/src/assets/images/profile.jpg" />
        </div>

        <el-descriptions class="descriptions" :column="3" size="large" border>
          <el-descriptions-item align="center">
            <template #label>
              <div class="cell-item">
                <el-icon>
                  <user />
                </el-icon>
                姓名
              </div>
            </template>
            {{ userInfo.userName }}
          </el-descriptions-item>
          <el-descriptions-item align="center">
            <template #label>
              <div class="cell-item">
                <el-icon>
                  <iphone />
                </el-icon>
                手机号码
              </div>
            </template>
            {{ userInfo.phonenumber }}
          </el-descriptions-item>
          <el-descriptions-item align="center">
            <template #label>
              <div class="cell-item">
                <el-icon>
                  <location />
                </el-icon>
                现居地
              </div>
            </template>
            {{ userInfo.presentAddress }}
          </el-descriptions-item>
          <el-descriptions-item align="center">
            <template #label>
              <div class="cell-item">
                <el-icon>
                  <tickets />
                </el-icon>
                家乡
              </div>
            </template>
            {{ userInfo.birthplace }}
          </el-descriptions-item>
          <el-descriptions-item span="2" align="center">
            <template #label>
              <div class="cell-item">
                <el-icon>
                  <Calendar />
                </el-icon>
                出生日期
              </div>
            </template>
            {{ userInfo.birthday }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template #label>
              <div class="cell-item">
                <el-icon>
                  <office-building />
                </el-icon>
                地址
              </div>
            </template>
            {{ userInfo.address }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="mainBottom">
        <h1>历史交易记录</h1>
        <div class="dealList">
          <div class="dealTop">
            <span>交易记录</span>
            <el-link :underline="false" type="primary">查看更多</el-link>
          </div>
          <div style="margin-top: 20px">
            <div class="dealListItem" v-for="deal in dealList" :key="deal.id">
              <el-image
                v-if="userInfo.avatar"
                :src="getBaseUrl() + userInfo.avatar"
              />
              <el-image v-else src="/src/assets/images/profile.jpg" r />
              <div class="content">
                <div class="username">{{ deal.integralInfo }}</div>
                <div class="info">{{ deal.createTime }}</div>
              </div>
            </div>
            <div style="margin-top: 40px">
              <el-divider v-if="loading"> 加载中... </el-divider>
              <el-divider v-if="noMore">无更多内容</el-divider>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div style="height: 20px"></div>
  </div>
</template>

<script setup>
import { getUserInfo } from "@/api/sports/deal.js";
import {
  listDetails as listIntegraldetails,
} from "@/api/sports/details.js";
const { proxy } = getCurrentInstance();
// 积分列表
const dealList = ref([]);
// 加载中
const loading = ref(false);
const noMore = ref(false);
// 总条数
const total = ref(0);
// 参数
const dataObj = reactive({
  userInfo: {
    avatar: "",
  },
  queryParams: {
    pageNum: 1,
    pageSize: 10,
  },
});
const { userInfo, queryParams } = toRefs(dataObj);
// 获取用户信息
function getInfo() {
  let userId = proxy.$route.query.userId ?? proxy.$store.getters.userId;
  getUserInfo(userId).then((res) => {
    userInfo.value = res.data;
  });
}
// 获取交易记录
function getDealList() {
  if (dealList.value.length >= total.value && dealList.value.length != 0) {
    noMore.value = true;
    return;
  }
  loading.value = true;
  listIntegraldetails(queryParams.value).then((res) => {
    dealList.value = [...dealList.value, ...res.rows];
    loading.value = false;
    total.value = res.total;
    queryParams.value.pageNum++;
  });
}
function load() {
  getDealList();
}

getInfo();
getDealList();
</script>

<style lang="scss" scoped>
.intergralList {
  background-color: #fff;
  min-height: 100vh;
  .navtop {
    display: flex;
    justify-content: center;
    padding-top: 20px;
    .breadcrumb {
      width: 85%;
      height: 100%;
    }
  }

  .main {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    .mainTop {
      width: 85%;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      margin-top: 50px;
      position: relative;
      overflow: hidden;
      .icon,
      span {
        border-bottom: 2px #67c23a var(--el-border-style);
      }

      .icon {
        position: absolute;
        left: -60px; // 宽度的50%
        width: 120px; // 设置宽度
        top: 50px; // 等同 span 的高度
        transform: rotateZ(-60deg);
      }
      span {
        height: 50px;
        font-size: 26px;
        font-weight: bold;
        padding: 5px 15px 0px 35px;
        overflow: hidden;
      }
    }

    .center {
      margin-top: 30px;
      width: 80%;
      .avatar {
        display: flex;
        justify-content: start;
        margin-left: 20px;
        .el-image {
          border-radius: 50%;
          width: 150px;
          height: 150px;
        }
      }
      .descriptions {
        margin-top: 30px;
        .cell-item {
          .el-icon {
            margin: 8px;
          }
        }
      }
    }
    .mainBottom {
      width: 80%;
      margin-top: 10px;
      h1 {
        text-align: start;
        font-size: 22px;
      }

      .dealList {
        width: 100%;
        min-height: 50vh;
        border: 1px #ddd solid;
        border-radius: 5px;
        padding: 15px 20px;
        .dealTop {
          display: flex;
          justify-content: space-between;
          align-items: center;
          span {
            font-weight: bold;
            font-size: 18px;
          }
        }
        .dealListItem {
          display: flex;
          justify-content: start;
          align-items: center;
          .el-image {
            width: 40px;
            margin-right: 10px;
            border-radius: 50%;
          }
          .content {
            padding: 15px;
            border-bottom: 1px #eee solid;
            width: 100%;
            text-align: start;
            .username {
              color: #333;
              font-size: 16px;
              margin-bottom: 10px;
            }
            .info {
              color: #666;
              font-size: 14px;
            }
          }
        }
      }
    }
  }
}
</style>
