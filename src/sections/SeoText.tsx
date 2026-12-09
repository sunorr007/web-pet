/**
 * SEO Hidden Text Component
 * Provides additional keyword-rich content for search engine indexing
 * without displaying it visually on the page.
 */
export default function SeoText() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: '1px',
        height: '1px',
        padding: 0,
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        borderWidth: 0,
      }}
    >
      <h2>伴宠居 - 同城宠物互助服务平台</h2>
      <p>
        伴宠居是一个专注于同城宠物互助的服务平台，提供宠物寄养、上门喂养、上门喂猫、上门遛狗等服务。
        平台免费入驻，零门槛加入，让有爱心、有宠物的人们能够彼此互助。
        无论你需要宠物寄养、宠物托管、宠物临时照顾，还是想利用空闲时间提供宠物服务赚点零花钱，伴宠居都是你的理想选择。
      </p>
      <p>
        伴宠居覆盖宠物寄养、上门喂猫、上门遛狗、宠物喂养、家庭式宠物寄养、猫咪寄养、狗狗寄养等多种服务类型。
        平台采用同城邻里互助模式，让你快速找到附近靠谱的宠物服务者或需求者。
        所有服务真实可评价，安全可靠，让宠物主人安心，让服务者放心。
      </p>
      <p>
        加入伴宠居宠物互助社区，结识同城宠友，分享养宠经验，传递爱心温暖。
        伴宠居致力于成为中国领先的宠物互助服务平台，连接每一位有爱心的宠物主人。
      </p>
      <ul>
        <li>宠物寄养 - 家庭式寄养，温馨安全</li>
        <li>上门喂养 - 上门喂猫、换粮换水、清理猫砂</li>
        <li>上门遛狗 - 专业遛狗服务</li>
        <li>宠物托管 - 临时托管，出差旅行无忧</li>
        <li>宠物照顾 - 全方位宠物照护服务</li>
        <li>同城宠物服务 - 基于地理位置的快速匹配</li>
        <li>邻里互助 - 社区宠物互助网络</li>
        <li>赚零花钱 - 利用空闲时间提供宠物服务</li>
        <li>免费入驻 - 不交入驻费用，零门槛加入</li>
      </ul>
    </div>
  )
}
