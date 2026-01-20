<template>
  <div class="intergralList">
    <div class="navtop">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/integral/list' }">
            奥运积分详情页
          </el-breadcrumb-item>
          <el-breadcrumb-item> 积分交易 </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    <div class="main">
      <div class="mainTop">
        <div class="icon"></div>
        <span> 积分交易 </span>
      </div>

      <!-- 我的账户 | admin 碳积分：1000 -->
      <div class="myInfoBox">
        <div class="info">
          <div class="user">
            <span class="my">我的账户</span>
            <span class="line"> | </span>
            <span class="name">
              <!-- <img src="@/assets/images/avatar.png" /> -->
              <el-image :src="user.avatar ?? '@/assets/images/avatar.png'" />
              {{ user.name }}
            </span>
          </div>
          <div style="width: 50px"></div>
          <div>
            <span class="integral">
              <img src="@/assets/logo/logoImg.png" />
              奥运积分：
              {{ user.integral.currentIntegral }}
            </span>
          </div>
        </div>
      </div>

      <div class="content">
        <!-- 功能按钮 -->
        <div class="top">
          <div>
            <el-tabs
              v-model="activeName"
              class="tabs"
              :stretch="false"
              @tab-change="handleParseTime"
            >
              <el-tab-pane label="待交易" name="0" />
              <el-tab-pane label="已交易" name="1" />
            </el-tabs>
          </div>
          <div class="topRight">
            <el-radio-group v-model="radioPosition" @change="handleParseTime">
              <el-radio-button
                v-for="radio in radioPositionList"
                :key="radio.label"
                :label="radio.s"
                >{{ radio.name }}</el-radio-button
              >
            </el-radio-group>
            <el-button type="success" @click="drawer = true">
              创建交易
            </el-button>
          </div>
        </div>
        <!-- 交易列表 -->
        <div class="center">
          <el-table :data="dealData">
            <el-table-column prop="id" label="#" width="60" align="center" />
            <el-table-column label="交易对象">
              <template #default="scope">
                <div
                  class="user-avatar"
                  style="cursor: pointer"
                  @click="handleUserAvatar(scope.row)"
                >
                  <el-image
                    v-if="scope.row.user.avatar"
                    :src="getBaseUrl() + scope.row.user.avatar"
                    style="width: 30px; height: 30px"
                  ></el-image>
                  <el-image
                    v-else
                    src="/src/assets/images/profile.jpg"
                    style="width: 30px; height: 30px"
                  />
                  <span style="margin-left: 10px">{{
                    scope.row.user.userName
                  }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              prop="integral"
              label="交易额 （奥运积分）"
              align="center"
              sortable
            />
            <el-table-column
              prop="createTime"
              label="发起日期"
              align="center"
              sortable
            />
            <el-table-column
              prop="money"
              label="支付金额 （RMB）"
              align="center"
              sortable
            />
            <el-table-column
              prop="serviceCharge"
              label="手续费"
              align="center"
              sortable
            >
              <template #default="scope">
                <span
                  >{{ scope.row.serviceCharge }}
                  <span style="font-size: 11px; color: #999"
                    >（10%）</span
                  ></span
                >
              </template>
            </el-table-column>

            <el-table-column
              prop="updateTime"
              label="交易日期"
              align="center"
              sortable
            >
              <template #default="{ row }">
                <span style="color: #999">
                  {{ row.status == "0" ? "————" : row.updateTime }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center">
              <template #default="{ row }">
                <el-button
                  type="primary"
                  plain
                  @click="handleBuyIntegral(row)"
                  :disabled="row.status != '0'"
                  >{{ row.status != "0" ? "已交易" : "购买" }}</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
        <pagination
          v-show="dealTotal > 0"
          :total="dealTotal"
          v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize"
          @pagination="handleParseTime"
        />
      </div>
    </div>

    <div style="height: 100px"></div>

    <!-- 创建交易抽屉 -->
    <el-drawer
      v-model="drawer"
      direction="rtl"
      :size="drawerSize"
      :show-close="false"
      title="I am the title"
      :with-header="false"
    >
      <template #default>
        <div>
          <!-- 账号信息 -->
          <h2 style="text-align: start">创建交易</h2>
          <div class="main" style="align-items: start">
            <div class="myInfoBox">
              <div class="info">
                <div class="user">
                  <span class="my">我的账户</span>
                  <span class="line"> | </span>
                  <span class="name">
                    <!-- 判断用户头像是否为空，为空则使用固定头像 -->
                    <el-image
                      :src="user.avatar ?? '@/assets/images/avatar.png'"
                    />
                    {{ userAvatar }}
                    <!-- {{ user.name }} -->
                  </span>
                </div>
                <div style="width: 50px"></div>
                <div>
                  <span class="integral">
                    <img src="@/assets/logo/logoImg.png" />
                    奥运积分：
                    {{ user.integral.currentIntegral }}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="integerDeal">
            <div>卖出积分：</div>
            <el-input-number
              v-model="integralDealValue"
              type="number"
              :controls="false"
              @change="handleIntegalChange"
              @blur="handleIntegalBlur"
            ></el-input-number>
          </div>
          <div class="integerDealInfo">
            <!--  -->
            预计收益：{{ (integralDealValue * 0.09)?.toFixed(2) }}￥
          </div>
          <div class="integerDealFooter">
            <el-button @click="drawer = false">取 消</el-button>
            <el-button type="success" @click="handleIntegalDealConfirm"
              >发布交易</el-button
            >
          </div>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { useStore } from "vuex";
import { listDeal, addDeal, buyIntegral } from "@/api/sports/deal.js";
import { ElMessage, ElMessageBox } from "element-plus";
import { parseTime } from "@/utils/neu"; // 引入时间工具
const { proxy } = getCurrentInstance();
const store = useStore();
// 获取积分对象
const user = computed(() => store.state.user);
// 选项卡的值
const activeName = ref("0");
// 单选组列表
const radioPositionList = [
  { label: "10m", name: "10m", s: 10 * 60 }, // s 指秒 相乘是懒得计算
  { label: "1h", name: "1h", s: 60 * 60 },
  { label: "6h", name: "6h", s: 6 * 60 * 60 },
  { label: "1d", name: "1d", s: 24 * 60 * 60 },
  { label: "7d", name: "7d", s: 7 * 24 * 60 * 60 },
  { label: "30d", name: "30d", s: 30 * 24 * 60 * 60 },
  { label: "all", name: "all", s: "" },
];
// 单选的值，默认选择all
const radioPosition = ref("");
// 交易数据
const dealData = ref([]);
// 创建交易抽屉开关
const drawer = ref(false);
// 抽屉大小
const drawerSize = ref("25%");
// 积分交易值
const integralDealValue = ref(0);
// 相关参数
const dealTotal = ref(0); // 交易总条数
const dataObj = reactive({
  // 查询参数
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    orderByColumn: "createTime", // 前端控制排序 ， 对createTime列
    isAsc: "desc", // 进行倒序排序，desc为倒序，asc为正序即默认排序
    updateTime: "",
    createTime: "",
  },
});
const { queryParams } = toRefs(dataObj);
onMounted(() => {
  // innerWidth 为页面宽度，window自带属性，直接调用即可
  if (innerWidth <= 1280) {
    drawerSize.value = "40%";
  }
});
// 当前交易积分列表
function getDealList({ timesStr } = {}) {
  // 待交易状态对createTime排序，已交易状态对updateTime排序
  if (activeName.value == "0") {
    queryParams.value.orderByColumn = "createTime";
    queryParams.value.createTime = timesStr;
    queryParams.value.updateTime = "";
  } else {
    queryParams.value.orderByColumn = "updateTime";
    queryParams.value.createTime = "";
    queryParams.value.updateTime = timesStr;
  }

  // 自定义状态，并展开查询参数
  listDeal({ status: activeName.value, ...queryParams.value }).then((res) => {
    dealTotal.value = res.total;
    dealData.value = res.rows.map((item) => {
      item.money = "￥" + (item.integral / 10).toFixed(2);
      item.serviceCharge = "￥" + (item.integral / 100).toFixed(2);
      return item;
    });
  });
}
// 点击用户头像
function handleUserAvatar(item) {
  proxy.$router.push("/integral/userinfo?userId=" + item.userId);
}
// 点击购买按钮
function handleBuyIntegral(row) {
  ElMessageBox.confirm(
    `是否确认花费
    <span style="color:red">￥</span>
    <span style="color:red;font-size:20px">${row.integral / 10}</span>

    购买： <span style="color:#67c23a;font-size:20px">${
      row.integral
    }</span> 积分`,
    "提示",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
      dangerouslyUseHTMLString: true,
    }
  )
    .then(() => {
      buyIntegral(row.id).then((res) => {
        if (res.code == 200) {
          ElMessage.success("购买成功");
          updateUserIntegral();
          getDealList();
        }
      });
    })
    .catch(() => {});
}
// 根据当前时间格式化
function handleParseTime() {
  // 获取十分钟、一小时、六小时、一天、七天、三十天前的时间
  let nowDate = new Date();
  nowDate.setSeconds(nowDate.getSeconds() - radioPosition.value);
  let timesStr = parseTime(nowDate);
  // 判断类型，决定是否传参
  getDealList(typeof radioPosition.value == "number" ? { timesStr } : "");
  // getDealList({ timesStr });
}
// 改变积分交易值时触发
function handleIntegalChange(value) {
  // 获得用户当前积分值
  let integral = user.value.integral.currentIntegral;
  // 判断用户输入积分 是否 大于用户当前积分
  if (value > integral) {
    integralDealValue.value = integral; // 大于则更改输入积分为最大积分
  }
  if (value < 0) {
    integralDealValue.value = 0; // 小于0则更改输入积分为0
  }
}
// 积分交易值失去焦点后
function handleIntegalBlur() {
  if (!integralDealValue.value) {
    // 如果输入积分为null，则更改为0
    integralDealValue.value = 0;
  }
}
// 点击发布交易按钮
function handleIntegalDealConfirm() {
  // 判断用户输入积分
  if (integralDealValue.value <= 0) {
    ElMessage.error("请输入交易积分"); // 小于0提示错误信息
    return;
  }

  // 发布交易提示信息
  ElMessageBox.confirm(
    `是否确认卖出 <span style="color:#67c23a;font-size:20px">
      ${integralDealValue.value}
      </span> 积分，预估收益
      <span style="color:red">￥</span>
      <span style="font-weight:bold;font-size:20px;color:red">${(
        integralDealValue.value * 0.09
      )?.toFixed(2)}
      </span> `,
    "提示",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
      dangerouslyUseHTMLString: true, // 开发html标签转化
    }
  )
    .then(() => {
      let form = {
        // integral: 5000,
        integral: integralDealValue.value,
      };
      addDeal(form).then((res) => {
        if (res.code == 200) {
          ElMessage.success("发布成功");
          getDealList();
          updateUserIntegral();
          drawer.value = false;
          integralDealValue.value = 0;
        }
      });
    })
    .catch(() => {});
}
// 更新用户积分
function updateUserIntegral() {
  proxy.$store.dispatch("GetIntegral");
}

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
    .myInfoBox {
      margin-top: 15px;
      min-width: 80%;
      display: flex;
      justify-content: end;

      .info {
        border-radius: 5px;
        border: 1px #ddd solid;
        padding: 10px;
        min-width: 300px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .user {
          display: flex;
          align-items: center;
          .my {
            color: #000;
          }
          .line {
            color: #1acfb5;
            margin: 0 10px;
          }
          .name {
            display: flex;
            align-items: center;
            .el-image {
              width: 30px;
              height: 30px;
              margin-right: 5px;
              border-radius: 50%;
            }
          }
        }
        .integral {
          display: flex;
          align-items: center;
          img {
            width: 25px;
            height: 25px;
            margin-right: 5px;
          }
        }
      }
    }

    .content {
      margin-top: 5px;
      border: 1px #ddd solid;
      border-radius: 10px;
      width: 80%;
      min-height: 60vh;
      padding: 20px;
      .top {
        display: flex;
        justify-content: space-between;

        // 调整tabs样式 - 开始
        :deep(.el-tabs__nav-wrap)::after {
          background-color: #ffffff;
        }

        :deep(.el-tabs__active-bar) {
          background: #13b69f;
          color: #13b69f;
          height: 3px !important;
          margin-top: 5px;
        }

        :deep(.el-tabs__item.is-active) {
          color: #13b69f;
          height: 46px;
        }

        :deep(.el-tabs__item) {
          font-family: MicrosoftYaHei, sans-serif;
          font-size: 16px;
          font-weight: normal;
          letter-spacing: 0em;
          color: #464646;
        }
        :deep(.el-tabs__header) {
          margin: 0;
        }
        // 调整tabs样式 - 结束

        .topRight {
          display: flex;
          align-items: center;

          // 调整 radio 样式 - 开始
          :deep(
              .el-radio-button__original-radio:checked + .el-radio-button__inner
            ) {
            background: var(--el-color-success);
            border-color: var(--el-color-success);
            box-shadow: -1px 0 0 0 var(--el-color-success);
            color: #fff;
          }
          :deep(.el-radio-button__inner:hover) {
            color: var(--el-color-success);
          }
          // 调整 radio 样式 - 结束

          .el-button {
            margin-left: 10px;
          }
        }
      }
      .center {
        margin-top: 20px;
        .user-avatar {
          display: flex;
          align-items: center;
          .el-image {
            border-radius: 50%;
          }
        }
      }

      .pagination-container {
        margin: 0 0 -10px 0;
        display: flex;
        justify-content: end;
        text-align: left;
      }
    }
  }

  .integerDeal {
    display: flex;
    align-items: center;
    justify-content: start;
    margin-top: 50px;
    margin-left: 20px;
    div {
      font-size: 16px;
      font-weight: bold;
      color: #333;
    }
    .el-input {
      width: 50%;
    }

    :deep(.el-input__wrapper) {
      box-shadow: 0px 1px 0px 0px
        var(--el-input-border-color, var(--el-border-color)) !important;
      border-radius: 0 !important;
    }
  }

  .integerDealInfo {
    text-align: start;
    margin-left: 20px;
    margin-top: 10px;
    font-size: 13px;
    color: #999;
  }

  .integerDealFooter {
    margin-top: 50px;
    text-align: right;
  }
}
</style>
