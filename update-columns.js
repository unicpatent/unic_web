// /update-columns.js

document.addEventListener('DOMContentLoaded', function() {

  // 게시물 카드를 생성하는 함수
  function createPostCard(post) {
    // ▼▼▼ 바로 이 부분이 수정되었습니다! ▼▼▼
    // alt 속성에 정적인 텍스트 대신 post.title 변수를 사용합니다.
    return `
      <a href="${post.url}" target="_blank" class="block">
          <div class="blog-card h-full">
              <div class="blog-card-img-wrapper">
                  <img src="${post.image}" alt="${post.title}">
              </div>
              <div class="p-4">
                  <p class="blog-card-title">${post.title}</p>
              </div>
          </div>
      </a>
    `;
  }
  // ▲▲▲ 여기까지가 수정된 부분입니다. ▲▲▲

  // 특정 카테고리의 게시물을 렌더링하는 함수
  function renderPosts(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // 해당 카테고리의 글만 필터링하고 최신 8개만 선택
    const filteredPosts = allPosts.filter(p => p.category === category).slice(0, 8);

    // HTML 생성
    const postsHtml = filteredPosts.map(createPostCard).join('');
    
    // HTML을 컨테이너에 삽입
    container.innerHTML = postsHtml;
  }

  // 각 섹션을 렌더링
  renderPosts('strategy', 'strategy-posts-container');
  renderPosts('patent', 'patent-posts-container');
  renderPosts('trademark', 'trademark-posts-container');
  
});