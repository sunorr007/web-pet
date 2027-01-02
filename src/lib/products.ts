/**
 * 同公司（北京烽鸿科技）旗下的其他站点，页脚「产品矩阵」按此顺序渲染。
 * 本站是伴宠居（www.fenghongtech.cn），所以列表不含自身。
 */
export type ProductId = 'clicktap' | 'cleardeck' | 'familygm' | 'wakeloop' | 'lannear';

export interface ProductLink {
  id: ProductId;
  name: string;
  description: string;
  url: string;
}

export const SIBLING_PRODUCTS: readonly ProductLink[] = [
  {
    id: 'clicktap',
    name: 'ClickTap 轻点点',
    description: 'Android 自动点击器 — 无障碍手势录制与定时任务',
    url: 'https://clicktap.fenghongtech.cn/zh/',
  },
  {
    id: 'cleardeck',
    name: 'ClearDeck 御流',
    description: 'Android 广告与跟踪拦截 — 本地 VPN 防火墙，免 root',
    url: 'https://cleardeck.fenghongtech.cn/zh/',
  },
  {
    id: 'familygm',
    name: 'FamilyGM',
    description: '街机与红白机模拟器 — 经典游戏 ROM 下载与离线游玩',
    url: 'https://familygm.fenghongtech.cn/',
  },
  {
    id: 'wakeloop',
    name: '戏精闹钟',
    description: '关不掉的闹钟 — 扫码、走路、做题才能停',
    url: 'https://wakeloop.fenghongtech.cn/zh/',
  },
  {
    id: 'lannear',
    name: '邻网 LanNear',
    description: 'Android 局域网扫描与入住前隐私排查 — 网络、蓝牙与磁场线索',
    url: 'https://lannear.fenghongtech.cn/zh/',
  },
];
