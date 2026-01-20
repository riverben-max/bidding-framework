<template>
  <div class="intergralList">
    <div class="navtop">
      <div class="breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/integral/list' }">
            奥运积分详情页
          </el-breadcrumb-item>
          <el-breadcrumb-item> 兑换奖励 </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    <div class="main">
      <div class="mainTop">
        <div class="icon"></div>
        <span> 兑换奖励 </span>
      </div>
      <div class="content">
        <el-row :gutter="20">
          <el-col :span="4">
            <div class="contentTopLeftSidebar">
              <div v-for="res in typeList" :key="res.id">
                <el-popover placement="right" width="400" trigger="hover">
                  <template #reference>
                    <div class="contentTopLeftSidebarItem">
                      <span
                        v-for="(item, index) in res.children"
                        :key="item.id"
                      >
                        {{ index == 0 ? "" : " /" }} {{ item.name }}
                      </span>
                    </div>
                  </template>

                  <div class="contentPopover">
                    <el-row
                      :gutter="20"
                      v-for="(item, index1) in res.children"
                      :key="item.id"
                      :style="{ marginTop: index1 == 0 ? '0' : '20px' }"
                    >
                      <el-col :span="item.name.length < 4 ? 6 : 8">
                        <span class="title">
                          {{ item.name }}
                          <el-icon>
                            <ArrowRight />
                          </el-icon>
                        </span>
                      </el-col>

                      <el-col :span="item.name.length < 4 ? 18 : 16">
                        <el-tag
                          class="tag"
                          v-for="tag in item.children"
                          :key="tag.id"
                          effect="plain"
                          round
                        >
                          {{ tag.name }}
                        </el-tag>
                      </el-col>
                    </el-row>
                  </div>
                </el-popover>
              </div>
            </div>
          </el-col>
          <!-- 轮播图 -->
          <el-col :span="15">
            <div class="block">
              <el-carousel height="350px">
                <el-carousel-item v-for="item in 4" :key="item">
                  <el-image
                    style="width: 100%; height: 100%"
                    src="/src/assets/images/banner1.png"
                  ></el-image>
                </el-carousel-item>
              </el-carousel>
            </div>
          </el-col>
          <!-- 右侧优惠活动 -->
          <el-col :span="5">
            <div class="discounts">
              <div class="top">
                <div class="border">
                  <div>今日秒杀</div>
                  <el-icon><AlarmClock /></el-icon>
                  <div>
                    {{ countDown }}
                  </div>
                </div>
              </div>
              <div class="center">
                <div class="border">
                  <div>今日秒杀</div>
                  <el-icon><AlarmClock /></el-icon>
                  <div>
                    {{ countDown }}
                  </div>
                </div>
              </div>
              <div class="bottom">
                <el-row>
                  <el-col :span="6">
                    <el-icon><Present /></el-icon>
                    <div class="subtitle">礼包卡</div>
                  </el-col>
                  <el-col :span="6">
                    <el-icon><CreditCard /></el-icon>
                    <div class="subtitle">加油卡</div>
                  </el-col>
                  <el-col :span="6">
                    <el-icon><Cellphone /></el-icon>
                    <div class="subtitle">话 费</div>
                  </el-col>
                  <el-col :span="6">
                    <el-icon><SwitchFilled /></el-icon>
                    <div class="subtitle">游 戏</div>
                  </el-col>
                </el-row>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-divider />
        <div class="contentBottom">
          <div class="title">
            <div class="line"></div>
            <span> 为你推荐 </span>
            <div class="line"></div>
          </div>
          <div class="center">
            <el-row :gutter="20">
              <el-col
                :span="6"
                v-for="item in [...shoppingList, ...shoppingList]"
                :key="item.id"
              >
                <el-card body-style="padding:0" @click="handleClickCard(item)">
                  <img :src="getBaseUrl() + item.imgUrl" style="width: 100%" />
                  <div class="contentText">
                    <div class="textTitle">
                      <el-tag type="danger" effect="dark" round size="small">
                        {{ item.type }}
                      </el-tag>
                      <div class="line-clamp-2">
                        {{ item.title }}
                      </div>
                    </div>
                    <div class="textMoney">
                      <span class="rmb">￥ </span>
                      <span class="moneyMain">
                        {{
                          (
                            item.price *
                            (parseInt(item.discount) / 100)
                          ).toFixed(0)
                        }}
                      </span>
                      <span class="moneyInfo">
                        .{{
                          (item.price * (parseInt(item.discount) / 100))
                            .toFixed(2)
                            .slice(-2)
                        }}
                      </span>
                    </div>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>
    </div>
    <div style="height: 100px"></div>
  </div>
</template>

<script setup>
import { listType } from "@/api/sports/type.js";
import { listShopping, buyShopping } from "@/api/sports/shopping";
import { ElMessage, ElMessageBox } from "element-plus";
const { proxy } = getCurrentInstance();
const countDown = ref("00:00:00");
const interval = ref(null);
const typeList = ref(null);
const shoppingList = ref([]);
onMounted(() => {
  getTimes("2024-07-08 08:00:00");
  getList();
  getShoppingList();
});

/** 查询商品分类列表 */
function getList() {
  listType().then((response) => {
    typeList.value = proxy.handleTree(response.data, "id", "parentId");
  });
}

// 查询商品列表
function getShoppingList() {
  listShopping().then((res) => {
    shoppingList.value = res.rows;
  });
}

// 点击商品
function handleClickCard(item) {
  ElMessageBox.confirm(
    `是否花费 <span style="color:red;font-size:20px">${(
      item.price * parseInt(item.discount)
    ).toFixed(0)}</span> 积分购买《${item.title}》`,
    "Warning",
    {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
      dangerouslyUseHTMLString: true,
    }
  )
    .then(() => {
      buy(item);
    })
    .catch(() => {});
}

// 购买商品
function buy(item) {
  buyShopping(item.id).then((res) => {
    if (res.code == 200) {
      ElMessage({
        type: "success",
        message: "购买成功",
      });
    }
    // 重新获取用户积分
    proxy.$store.dispatch("GetIntegral");
  });
}

// 计算时间差
function getTimes(midnight) {
  const nowTime = new Date();
  if (midnight == null) {
    midnight = new Date(
      nowTime.getFullYear(),
      nowTime.getMonth(),
      nowTime.getDate() + 1,
      0,
      0,
      0
    );
  } else {
    midnight = new Date(midnight);
  }

  if (nowTime > midnight) {
    midnight.setDate(midnight.getDate() + 1);
    getTimes(midnight);
    return;
  }
  const timeDifference = midnight - nowTime;

  const h = Math.floor(timeDifference / (1000 * 60 * 60));
  const m = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((timeDifference % (1000 * 60)) / 1000);

  countDown.value = `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(
    2,
    "0"
  )}`;

  if (!interval.value) {
    interval.value = setInterval(() => {
      getTimes(midnight);
    }, 1000);
  }
}

onBeforeUnmount(() => {
  clearInterval(interval.value);
});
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
      width: 80%;
      margin-top: 20px;
      .contentTopLeftSidebar {
        border: 1px #ddd solid;
        border-radius: 5px;
        padding: 10px;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        .contentTopLeftSidebarItem {
          color: #666;
          text-align: start;
          padding: 10px;
          span {
            padding: 5px 0;
          }
          &:hover span {
            color: #1acfb5;
            border-bottom: 2px #1acfb5 solid;
          }
        }
      }

      .discounts {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
        .top,
        .center,
        .bottom {
          border: 1px #ddd solid;
          border-radius: 5px;
          display: flex;
          padding: 10px;
          .border {
            border: 1px #1acfb4 solid;
            border-radius: 10px;
            padding: 5px 15px;
            background-color: #21f8d825;
            .el-icon {
              margin: 10px 0;
              color: #1acfb4;
              font-size: 20px;
            }
          }
        }
        .bottom {
          .el-row {
            width: 100%;
            .subtitle {
              font-size: 12px;
              color: #666;
            }
            .el-icon {
              font-size: 24px;
              color: #1acfb4;
            }
          }
        }
      }

      .contentBottom {
        .title {
          display: flex;
          justify-content: center;
          align-items: center;
          .line {
            width: 30px;
            height: 5px;
            background-color: #1acfb4;
            transform: rotateZ(-45deg);
            margin: 0 30px;
          }
          span {
            font-size: 20px;
            font-weight: bold;
          }
        }
        .center {
          .el-card {
            margin-top: 20px;
          }

          .contentText {
            padding: 20px;
            .textTitle {
              text-align: start;
              font-size: 14px;
              color: #666;
              line-height: 28px;

              .line-clamp-2 {
                position: relative;
                height: 4em; /* 两行文本的高度，根据字体大小调整 */
                overflow: hidden;
                text-align: justify;
                &::after {
                  content: "...";
                  position: absolute;
                  bottom: 0;
                  right: 0px;
                  padding-left: 40px;
                  background: linear-gradient(to right, transparent, white 50%);
                }
              }
            }
            .textMoney {
              color: #fa3534;
              font-weight: bold;
              text-align: start;
              margin-top: 10px;
              .rmb,
              .moneyInfo {
                font-size: 12px;
              }
              .moneyMain {
                font-size: 18px;
              }
            }
          }
        }
      }
    }
  }
}

.contentPopover {
  padding: 10px 0 0px 20px;

  .title {
    font-size: 18px;
    color: #1acfb5;
  }

  .tag {
    margin: 0 10px 10px 10px;
  }
}

@media screen and (max-width: 375px) {
  .intergralList {
    .main {
      .content {
        width: 100%;
        .contentTopLeftSidebar {
          display: none;
        }
        .discounts {
          display: none;
        }
      }
    }
  }
}
</style>
