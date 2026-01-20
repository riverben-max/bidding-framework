import request from '@/utils/request'

// 查询用户奥运积分详情列表
export function listIntegraldetails(query) {
  return request({
    url: '/integral/integraldetails/list',
    method: 'get',
    params: query
  })
}
// 查询用户奥运积分详情来源列表
export function listIntegraldetailsSources(query) {
  return request({
    url: '/integral/integraldetails/sources',
    method: 'get',
    params: query
  })
}

// 查询用户奥运积分详情详细
export function getIntegraldetails(id) {
  return request({
    url: '/integral/integraldetails/' + id,
    method: 'get'
  })
}

// 新增用户奥运积分详情
export function addIntegraldetails(data) {
  return request({
    url: '/integral/integraldetails',
    method: 'post',
    data: data
  })
}

// 修改用户奥运积分详情
export function updateIntegraldetails(data) {
  return request({
    url: '/integral/integraldetails',
    method: 'put',
    data: data
  })
}

// 删除用户奥运积分详情
export function delIntegraldetails(id) {
  return request({
    url: '/integral/integraldetails/' + id,
    method: 'delete'
  })
}
