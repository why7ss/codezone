import './About.css'

export default function About() {
  return (
    <>
      <div className="info_block">
        <h3>ПРО НАС</h3>
        <p>SHOP.CO - интернет-магазин сучасного<br/>одягу, створений для тих, хто любить<br/>стиль, комфорт и якисть.</p>
        <img src="https://cdn.discordapp.com/attachments/973275438090694707/1575193155136004127/3j56q6p.png?ex=6b10f631&is=6b0fa4b1&hm=749d008ce2e2b2d8b3d8a36acc435af59b96817e020c943b6e2437ae67b6a101&" alt="" />
      </div>

      <footer className="info_stat">
        <div className="info_stat_item">
            <p>Швидка<br/>доставка</p>
        </div>
        <div className="info_stat_item">
            <p>Перевирена<br/>якисть</p>
        </div>
        <div className="info_stat_item">
            <p>Пидтримка<br/>клиентив</p>
        </div>
      </footer>
    </>
  )
}