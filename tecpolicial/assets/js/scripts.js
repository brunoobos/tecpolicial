// assets/js/scripts.js
document.addEventListener('DOMContentLoaded', () => {
    // Carrega estados do Firestore
    db.collection("estados").where("ativo", "==", true)
      .get()
      .then(querySnapshot => {
        const container = document.getElementById('estadosList');
        
        // Limpa o container antes de adicionar
        container.innerHTML = '';
        
        querySnapshot.forEach(doc => {
          const estado = doc.data();
          const card = document.createElement('div');
          card.className = 'estado-card';
          card.innerHTML = `
            <h2>${estado.nome}</h2>
            <a href="estado/${estado.sigla.toLowerCase()}.html" class="btn-estado">
              Ver Concursos
            </a>
          `;
          container.appendChild(card);
        });
      })
      .catch(error => {
        console.error("Erro ao carregar estados:", error);
      });
  });