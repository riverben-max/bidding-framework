import request from '@/utils/request'

// 查询会员产品列表
export function listMemberProduct(query) {
  return request({
    url: '/bid/memberProduct/list',
    method: 'get',
    params: query
  })
}

// 查询会员产品详细
export function getMemberProduct(id) {
  return request({
    url: '/bid/memberProduct/' + id,
    method: 'get'
  })
}

// 新增会员产品
export function addMemberProduct(data) {
  return request({
    url: '/bid/memberProduct',
    method: 'post',
    data: data
  })
}

// 修改会员产品
export function updateMemberProduct(data) {
  return request({
    url: '/bid/memberProduct',
    method: 'put',
    data: data
  })
}

// 删除会员产品
export function delMemberProduct(id) {
  return request({
    url: '/bid/memberProduct/' + id,
    method: 'delete'
  })
}
