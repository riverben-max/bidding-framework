import request from '@/utils/request'

// 查询用户奥运积分列表
export function listIntegral(query) {
  return request({
    url: '/sports/integral/list',
    method: 'get',
    params: query
  })
}

// 查询用户奥运积分详细
export function getIntegral(id) {
  return request({
    url: '/sports/integral/' + id,
    method: 'get'
  })
}

// 查询用户奥运积分详细
export function getUserIntegral() {
  return request({
    url: '/sports/integral/userIntegral',
    method: 'get'
  })
}

// 新增用户奥运积分
export function addIntegral(data) {
  return request({
    url: '/sports/integral',
    method: 'post',
    data: data
  })
}

// 修改用户奥运积分
export function updateIntegral(data) {
  return request({
    url: '/sports/integral',
    method: 'put',
    data: data
  })
}

// 删除用户奥运积分
export function delIntegral(id) {
  return request({
    url: '/sports/integral/' + id,
    method: 'delete'
  })
}

// 导出用户奥运积分
export function exportIntegral(query) {
  return request({
    url: '/sports/integral/export',
    method: 'get',
    params: query
  })
}