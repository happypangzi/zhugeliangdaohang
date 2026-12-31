// 将本文件和 index.html 放在同一目录。每个新闻站可以有各自的站名和 API 地址。
window.NEWS_CONFIG = {
  siteName: '城市之门',
  apiBase: '/news-service'
};

// 公网示例（替换上方 apiBase 的值）：'https://news-api.example.com'
// 有代理前缀：'https://news-api.example.com/news-service'
// 同站反向代理：'/news-service'（通过网站访问页面时使用）
