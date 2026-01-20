<template>
  <div class="intergralList">
    <div class="navtop">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item> 奥运积分详情页 </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    <div class="main">
      <div class="mainTop">
        <div class="icon"></div>
        <span> 积分总览 </span>
      </div>

      <div class="content">
        <el-row class="statistic">
          <el-col :span="6">
            <el-statistic :value="integral.historicalIntegral">
              <template #title>
                <div class="statisticTitle">历史总积分</div>
              </template>
            </el-statistic>
          </el-col>
          <el-col :span="6">
            <el-statistic :value="todaySourcesIntegral">
              <template #title>
                <div class="statisticTitle">今日入账积分</div>
              </template></el-statistic
            >
          </el-col>
          <el-col :span="6">
            <el-statistic :value="todayChangeIntegral">
              <template #title>
                <div class="statisticTitle">今日交易积分</div>
              </template></el-statistic
            >
          </el-col>
          <el-col :span="6">
            <el-statistic
              :value="integral.currentIntegral"
              :value-style="{ color: '#1acfb5' }"
            >
              <template #title>
                <div class="statisticTitle">当前总积分</div>
              </template>
            </el-statistic>
          </el-col>
        </el-row>

        <el-divider />

        <el-row :gutter="20">
          <el-col :span="11">
            <!-- v-infinite-scroll - element-plus 内置指令，无限滚动，可用于overflow:atuo样式上 -->
            <div class="source" v-infinite-scroll="sourceListLoad">
              <div class="sourceTitle">积分来源</div>

              <el-timeline class="timeline">
                <el-timeline-item
                  v-for="source in sourceList"
                  :key="source.id"
                  :timestamp="source.createTime.slice(0, 10)"
                  placement="top"
                >
                  <el-card :body-style="{ padding: '0 15px' }">
                    <p>{{ source.integralInfo }}</p>
                    <p>积分入账时间：{{ source.createTime }}</p>
                  </el-card>
                </el-timeline-item>
              </el-timeline>
            </div>
          </el-col>

          <el-col :span="13" style="display: flex; justify-content: center">
            <div class="purpose">
              <div class="purposeTitle">积分用途</div>
              <div style="height: 20px"></div>
              <el-row>
                <el-col :span="7">
                  <div style="cursor: pointer" @click="handleClickShopping">
                    <el-icon :size="iconSize"><ShoppingCart /></el-icon>
                    <div class="purposeText">兑换奖励</div>
                  </div>
                </el-col>
                <el-col :span="1">
                  <el-divider direction="vertical" class="purposeLine"
                /></el-col>
                <el-col :span="7">
                  <div style="cursor: pointer" @click="handleClickDeal">
                    <el-icon :size="iconSize"><Money /></el-icon>
                    <div class="purposeText">交易</div>
                  </div>
                </el-col>
                <el-col :span="1">
                  <el-divider direction="vertical" class="purposeLine" />
                </el-col>
                <el-col :span="7">
                  <div style="cursor: pointer" @click="handleIntegralTask">
                    <el-icon :size="iconSize"><Refresh /></el-icon>
                    <!-- <div class="purposeText">捐赠</div> -->
                    <div class="purposeText">获得积分</div>
                  </div>
                </el-col>
              </el-row>

              <div class="purposeInfo">用途说明</div>

              <div class="purposeCollapse">
                <el-collapse accordion>
                  <el-collapse-item title="兑换奖励">
                    <div>
                      用户可使用在招投标网所获得的碳积分进入兑换奖励入口兑换奖励，可兑换网站所提供的奖励，兑换完毕之后会根据您的个人信息发放至您的账号/地址。
                    </div>
                    <div>最终解释权归平台所有。</div>
                  </el-collapse-item>
                  <el-collapse-item title="交易">
                    <div>
                      用户可使用在招投标网所获得的碳积分进入兑换奖励入口兑换奖励，可兑换网站所提供的奖励，兑换完毕之后会根据您的个人信息发放至您的账号/地址。
                    </div>
                    <div>最终解释权归平台所有。</div>
                  </el-collapse-item>
                  <el-collapse-item title="捐赠">
                    <div>
                      用户可使用在招投标网所获得的碳积分进入兑换奖励入口兑换奖励，可兑换网站所提供的奖励，兑换完毕之后会根据您的个人信息发放至您的账号/地址。
                    </div>
                    <div>最终解释权归平台所有。</div>
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <div style="height: 100px"></div>
  </div>
</template>

<script setup>
import { useStore } from "vuex";
import {
  listDetails as listIntegraldetails,
  listDetailsSources as listIntegraldetailsSources,
} from "@/api/sports/details.js";
import { parseTime } from "@/utils/neu";
const { proxy } = getCurrentInstance();
const store = useStore();

// 获取积分对象
const integral = computed(() => store.state.user.integral);
// 字体大小
const iconSize = 60;

// 历史积分来源数组
const sourceList = ref([]);
// 积分来源条数
const sourceTotal = ref(0);
// 参数
const dataObj = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    total: 0,
  },
  rules: {},
});

const { queryParams } = toRefs(dataObj);

// 今日入账积分
const todaySourcesIntegral = ref(null);
// 今日交易积分
const todayChangeIntegral = ref(null);
onMounted(() => {
  getTodayAllList();
});

// 历史积分来源列表 - 倒序 一次十条
function getSourceList() {
  // 判断积分来源数字组长度是否到达最大条数
  if (sourceList.value.length >= sourceTotal.value && sourceTotal.value > 0)
    return;

  listIntegraldetailsSources(queryParams.value).then((res) => {
    sourceTotal.value = res.total;

    // 展开原数组，合并新数组
    sourceList.value = [...sourceList.value, ...res.rows];

    // 请求完成后增加页数
    queryParams.value.pageNum++;
  });
}

// 积分来源的无限滚动
function sourceListLoad() {
  getSourceList();
}

// 获取当日积分变动记录
function getTodayAllList() {
  let tempForm = {
    createTime: parseTime(new Date(), "{y}-{m}-{d}"), // 获取当日日期
    pageSize: 999999,
  };

  listIntegraldetails(tempForm).then((res) => {
    todayChangeIntegral.value = res.rows.reduce((acc, item) => {
      return (acc += Math.abs(item.integralValue)); // 汇总今日全部变动积分
    }, 0);

    todaySourcesIntegral.value = res.rows.reduce((acc, item) => {
      return (acc += item.integralValue >= 0 ? item.integralValue : 0); // 汇总今日入账积分
    }, 0);
  });
}

// 点击兑换奖励图标
function handleClickShopping() {
  proxy.$router.push("/integral/shopping");
}

// 点击交易图标
function handleClickDeal() {
  proxy.$router.push("/integral/deal");
}

// 点击获得积分
function handleIntegralTask() {
  proxy.$router.push("/integral/task");
}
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

    .content {
      width: 70%;
      margin-top: 50px;
      .statistic {
        .el-col {
          text-align: center;
        }
        .statisticTitle {
          font-size: 20px;
          color: #333;
          padding-bottom: 20px;
        }
      }

      .source {
        width: 100%;
        height: 500px;
        overflow: auto;
        margin-left: 10px;
        padding: 10px 30px;
        border: 1px #999 solid;
        position: relative;
        text-align: start;

        .sourceTitle {
          margin-bottom: 20px;
          color: #1acfb5;
          font-weight: bold;
          font-size: 16px;
          text-align: start;
        }

        .timeline {
          position: absolute;
          left: 0px;
        }
      }

      .purpose {
        width: 100%;
        margin-left: 40px;
        .el-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .purposeTitle {
          margin-bottom: 20px;
          color: #1acfb5;
          font-weight: bold;
          font-size: 16px;
          text-align: start;
        }
        .purposeLine {
          height: 80%;
        }
        .purposeText {
          margin-top: 20px;
          font-size: 18px;
          font-weight: bold;
        }
        .purposeInfo {
          font-weight: bold;
          font-size: 15px;
          margin-top: 20px;
          text-align: start;
        }

        .purposeCollapse {
          margin-top: 20px;
          text-align: start;
        }
      }
    }
  }
}
</style>
