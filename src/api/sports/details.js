import request from '@/utils/request'

// 查询用户奥运积分详情列表
export function listDetails(query) {
  return request({
    url: '/sports/details/list',
    method: 'get',
    params: query
  })
}

// 查询用户奥运积分详情来源列表
export function listDetailsSources(query) {
  return request({
    url: '/sports/details/sources',
    method: 'get',
    params: query
  })
}

// 查询用户奥运积分详情详细
export function getDetails(id) {
  return request({
    url: '/sports/details/' + id,
    method: 'get'
  })
}

// 新增用户奥运积分详情
export function addDetails(data) {
  return request({
    url: '/sports/details',
    method: 'post',
    data: data
  })
}

// 修改用户奥运积分详情
export function updateDetails(data) {
  return request({
    url: '/sports/details',
    method: 'put',
    data: data
  })
}

// 删除用户奥运积分详情
export function delDetails(id) {
  return request({
    url: '/sports/details/' + id,
    method: 'delete'
  })
}

// 导出用户奥运积分详情
export function exportDetails(query) {
  return request({
    url: '/sports/details/export',
    method: 'get',
    params: query
  })
}