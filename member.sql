USE `carbon`;

CREATE TABLE IF NOT EXISTS `member_product` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `name` varchar(50) DEFAULT NULL COMMENT '产品名称',
  `price` decimal(10,2) DEFAULT NULL COMMENT '产品价格',
  `duration` varchar(50) DEFAULT NULL COMMENT '有效期(如：年)',
  `privileges` text COMMENT '会员特权',
  `create_time` datetime DEFAULT NULL COMMENT '创建时间',
  `update_time` datetime DEFAULT NULL COMMENT '更新时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='会员产品信息表';

CREATE TABLE IF NOT EXISTS `member_record` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `enterprise_name` varchar(100) DEFAULT NULL COMMENT '企业名称',
  `product_name` varchar(50) DEFAULT NULL COMMENT '产品名称',
  `purchase_time` datetime DEFAULT NULL COMMENT '购买时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='产品销售记录表';

INSERT INTO `member_product` (`name`, `price`, `duration`, `privileges`, `create_time`) VALUES
  ('VIP1', 4999.00, '年', '1. 短信推送60条/月\n2. 电脑远程桌面服务 12次/年\n3. 专属人工服务', NOW()),
  ('VIP2', 5999.00, '年', '1. 短信推送90条/月\n2. 电脑远程桌面服务 18次/年\n3. 专属人工服务', NOW()),
  ('VIP3', 6999.00, '年', '1. 短信推送60条/月\n2. 电脑远程桌面服务 24次/年\n3. 专属人工服务', NOW());
