import request from '@/utils/request'

// 查询销售记录列表
export function listMemberRecord(query) {
  return request({
    url: '/bid/memberRecord/list',
    method: 'get',
    params: query
  })
}

// 查询销售记录详细
export function getMemberRecord(id) {
  return request({
    url: '/bid/memberRecord/' + id,
    method: 'get'
  })
}

// 新增销售记录
export function addMemberRecord(data) {
  return request({
    url: '/bid/memberRecord',
    method: 'post',
    data: data
  })
}

// 修改销售记录
export function updateMemberRecord(data) {
  return request({
    url: '/bid/memberRecord',
    method: 'put',
    data: data
  })
}

// 删除销售记录
export function delMemberRecord(id) {
  return request({
    url: '/bid/memberRecord/' + id,
    method: 'delete'
  })
}
