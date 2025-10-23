document.addEventListener('click', function (e) {
  const quickViewBtn = e.target.closest('.quick-view-btn');
  if (quickViewBtn) {
    e.preventDefault();
    e.stopPropagation();

    // 显示模态框
    document.getElementById('quick-view-modal').style.display = 'block';

    // 显示简单内容（先让功能跑起来）
    document.getElementById('quick-view-content').innerHTML = `
      <h2>Quick View 功能</h2>
      <p>模态框显示成功！</p>
      <p>下一步可以添加真实的产品数据</p>
    `;
  }
});

// 关闭功能
document.getElementById('quick-view-overlay').addEventListener('click', function (e) {
  if (e.target === this || e.target.id === 'quick-view-close') {
    document.getElementById('quick-view-modal').style.display = 'none';
  }
});

// ESC键关闭
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    document.getElementById('quick-view-modal').style.display = 'none';
  }
});
