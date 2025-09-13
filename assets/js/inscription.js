 document.addEventListener("DOMContentLoaded", function () {
        const form = document.getElementById("signupForm");
        const notification = document.getElementById("notification");
        const loading = document.getElementById("loading");

        form.addEventListener("submit", async function (e) {
          e.preventDefault();

          // Afficher le chargement
          loading.style.display = "block";
          notification.style.display = "none";

          // Récupérer les valeurs du formulaire
          const nom = document.getElementById("nom").value;
          const prenom = document.getElementById("prenom").value;
          const email = document.getElementById("email").value;
          const password = document.getElementById("password").value;

          try {
            // Envoyer les données au backend
            const response = await fetch("http://localhost/ProjetBackend/", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                action: "register",
                nom: nom,
                prenom: prenom,
                email: email,
                password: password,
              }),
            });

            const data = await response.json();

            // Cacher le chargement
            loading.style.display = "none";

            // Afficher le résultat
            if (data.success) {
              showNotification(data.message, "success");
              // Réinitialiser le formulaire après succès
              form.reset();
              setTimeout(() => {
                window.location.href = "connexion.html";
              }, 2000);
            } else {
              showNotification(data.message, "error");
            }
          } catch (error) {
            // Cacher le chargement et afficher l'erreur
            loading.style.display = "none";
            showNotification("Erreur de connexion au serveur", "error");
            console.error("Erreur:", error);
          }
        });

        function showNotification(message, type) {
          notification.textContent = message;
          notification.className = "notification " + type;
          notification.style.display = "block";

          // Cacher la notification après 5 secondes
          setTimeout(() => {
            notification.style.display = "none";
          }, 5000);
        }
      });