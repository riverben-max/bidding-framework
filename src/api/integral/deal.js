import request from "@/utils/request";

// 查询积分交易列表
export function listDeal(query) {
  return request({
    url: "/integral/deal/list",
    method: "get",
    params: query,
  });
}

// 查询积分交易详细
export function getDeal(id) {
  return request({
    url: "/integral/deal/" + id,
    method: "get",
  });
}

// 查询用户信息
export function getUserInfo(userId) {
  return request({
    url: "/integral/deal/userInfo/" + userId,
    method: "get",
  });
}

// 新增积分交易
export function addDeal(data) {
  return request({
    url: "/integral/deal",
    method: "post",
    data: data,
  });
}
// 购买积分
export function buyIntegral(id) {
  return request({
    url: "/integral/deal/buy/" + id,
    method: "get",
  });
}
