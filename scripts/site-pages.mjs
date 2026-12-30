/**
 * 站点可索引页面清单：预渲染与构建校验共用同一份，避免路由列表漂移。
 *
 * path 是 URL 路径（带尾斜杠），out 是 dist 里的输出文件，
 * mustContain 是预渲染自检必须出现在正文里的文本。
 */
export const SITE = 'https://www.fenghongtech.cn'

export const PAGES = [
  {
    path: '/',
    out: 'index.html',
    mustContain: [
      '有爱有闲，共护萌宠',
      '伴宠居是什么',
      '我是需求方',
      '免费入驻，不交任何入驻费用',
      '有爱社区，温暖互助还能赚零花钱',
      '发布需求后多久有人接单',
    ],
  },
  {
    path: '/about/',
    out: 'about/index.html',
    mustContain: ['关于伴宠居与北京烽鸿科技', '北京烽鸿科技有限责任公司', '烽鸿科技旗下产品', 'ClickTap 轻点点'],
  },
  {
    path: '/pet-boarding/',
    out: 'pet-boarding/index.html',
    mustContain: ['宠物寄养：把毛孩子托付给同城宠友', '家庭式宠物寄养', '宠物寄养多少钱一天'],
  },
  {
    path: '/cat-feeding/',
    out: 'cat-feeding/index.html',
    mustContain: ['上门喂猫：让猫咪留在熟悉的家', '上门喂猫服务包含什么', '上门喂猫一次多少钱'],
  },
  {
    path: '/dog-walking/',
    out: 'dog-walking/index.html',
    mustContain: ['上门遛狗：白天不在家，也有人带狗狗出门', '上门遛狗服务做什么', '上门遛狗怎么收费'],
  },
  {
    path: '/pet-sitter-platform/',
    out: 'pet-sitter-platform/index.html',
    mustContain: ['宠物寄养平台：同城互助，让宠友帮宠友', '平台提供哪些服务', '宠物寄养平台哪个好'],
  },
  {
    path: '/pet-service-partner/',
    out: 'pet-service-partner/index.html',
    mustContain: ['宠物兼职：用空闲时间帮人照护宠物，赚点零花钱', '怎么成为服务方接单', '宠物兼职 app 哪个好'],
  },
]
