function publishProject() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const code = document.getElementById("code").value;
  
    if (!title || !description) {
      alert("Please fill all required fields");
      return;
    }
  
    const projectDiv = document.createElement("div");
    projectDiv.className = "project";
  
    projectDiv.innerHTML = `
      <h3>${title}</h3>
      <p>${description}</p>
      <pre>${escapeHtml(code)}</pre>
    `;
  
    document.getElementById("projects").appendChild(projectDiv);
  
    clearForm();
  }
  
  function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("code").value = "";
  }
  
  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, function (m) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      })[m];
    });
  }