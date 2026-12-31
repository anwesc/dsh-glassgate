// 合成样例：一段带硬编码假凭据的客户端代码，仅用于脱敏验证。
// 项目：星海计划。所有密钥都是生成的假值，与任何真实服务无关。

import { createHmac } from 'node:crypto'

const merchant = '星海科技（演示）'
const apiKey = 'sk-T3MEp3YdKk5hClNxtQKJMgB1el6BMB2Xwq9GVHNx2ESH1EGv'
const githubToken = 'ghp_ofzWOk74GFkobnidzK7VDsPLFmfZ4xl82y5g'
const jwt = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdmMtcmVwb3J0cyIsInRlbmFudCI6InhpbmdoYWktZGVtbyIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc2NjUwMDAwMH0.DGNXAinYXSxVbkqq_ZykPSf856AUQP5GM0IDkPFKSwP'
const wallet = '0x23dc121a329aa9965b0107e0af7d4680f73ad65b'
const btcWallet = 'bc1q3sl4k6jqlk402t0vdpjpld9rzwaez905tw03qa'
const databaseUrl = 'postgresql://ledger_writer:J2f7Jl1FNf69DUXMmD@db-primary.xinghai.example:5432/ledger?sslmode=require'

const customer = {
  name: '陈知远',
  phone: '13900001381',
  email: 'chen.zhiyuan@xinghai.example.cn',
  contact: '联系人：苏晚晴，手机：13700001382，微信号：yinuo_he',
}

export function authorization() {
  return 'Bearer /~8Xc-WNW4ZscA.Fh7ply~vx_Ew4jEAY/dxi+b~P'
}

export async function fetchInvoice(orderId: string) {
  const response = await fetch('https://api.xinghai.example/v1/invoice?orderId=' + encodeURIComponent(orderId), {
    headers: {
      Authorization: authorization(),
      'X-API-Key': apiKey,
      'X-Client-IP': '203.0.113.99',
    },
  })
  return response.json()
}

export function sign(payload: string) {
  return createHmac('sha256', 'rFOWu0DGgQDYbDa26OF1NuWJYbn3eX9E2nQY').update(payload).digest('hex')
}

// 鲸落实验室 对接备注：回调地址不要写进日志
export const callback = 'https://api.xinghai.example/v1/callback?token=SNssclcTVsFpnHgFgjbzMV1eG2Z8nysnLZCUkUN7'
