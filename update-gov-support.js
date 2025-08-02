document.addEventListener('DOMContentLoaded', function() {
  const container = document.getElementById('gov-projects-container');
  
  if (container && typeof govProjects !== 'undefined' && govProjects.length > 0) {
    const projectsHTML = govProjects.map(project => `
      <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border-l-4 border-[#54B435]">
          <h3 class="text-xl font-bold text-[#0F172A] mb-4">${project.title}</h3>
          <div class="text-[#2F3B40] space-y-2">
              <p><span class="font-semibold">신청기간:</span> ${project.period}</p>
              <p><span class="font-semibold">홈페이지:</span> 
                  <a href="${project.url}" target="_blank" class="btn-outline text-sm py-1 px-3 mt-2 inline-block">바로 가기</a>
              </p>
          </div>
      </div>
    `).join('');
    
    container.innerHTML = projectsHTML;
  }
});