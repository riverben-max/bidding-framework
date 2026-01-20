import request from "@/utils/request";

// 查询商品管理列表
export function listShopping(query) {
  return request({
    url: "/shopping/shopping/list",
    method: "get",
    params: query,
  });
}
// 购买商品
export function buyShopping(id) {
  return request({
    url: "/sports/shopping/buy/" + id,
    method: "get",
  });
}
// 查询商品管理详细
export function getShopping(id) {
  return request({
    url: "/shopping/shopping/" + id,
    method: "get",
  });
}

// 新增商品管理
export function addShopping(data) {
  return request({
    url: "/shopping/shopping",
    method: "post",
    data: data,
  });
}

// 修改商品管理
export function updateShopping(data) {
  return request({
    url: "/shopping/shopping",
    method: "put",
    data: data,
  });
}

// 删除商品管理
export function delShopping(id) {
  return request({
    url: "/shopping/shopping/" + id,
    method: "delete",
  });
}
