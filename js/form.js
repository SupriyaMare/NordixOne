document.addEventListener("DOMContentLoaded", function () {
  function unlockScroll() {
    $("body").removeClass("body-modal-open");
    $("body").css("top", "");
    window.scrollTo(0, scrollPosition);
  }

  document.querySelectorAll("form.job-form").forEach((form) => {
    const submitButton = form.querySelector(".contact-btn");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

       const formData = new FormData(form);
        form.querySelectorAll("input, textarea, button").forEach((el) => el.disabled = true);
        submitButton.textContent = "Submitting...";

        const endpoint = form.dataset.endpoint;
        // console.log('endpoint', endpoint);

      axios
        .post(`/api/${endpoint}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
        .then((response) => {
          // Find the modal body to replace content
          const modalBody = form.closest(".modal-body");
          if (modalBody) {
            modalBody.innerHTML = `
              <div class="d-flex flex-column justify-content-center align-items-center text-center" style="min-height: 400px;">
                <h2 style="color: white; margin-bottom: 1rem;">Thank you for submitting!</h2>
                <h3 style="color: #13AFE3; margin-bottom: 2rem;">We will contact you soon</h3>
              </div>`;
          } else {
            // Fallback: try to find modal content
            const modalContent = form.closest(".modal-content");
            if (modalContent) {
              modalContent.innerHTML = `
                <div class="modal-header border-0 d-flex justify-content-end p-0 bg-transparent">
                  <button type="button" class="btn btn-secondary-blue-rounded" data-bs-dismiss="modal" aria-label="Close">
                    Close <img src="img/icons/cross-circle.png" alt="cross" class="ms-1 close-icon"/>
                  </button>
                </div>
                <div class="modal-body p-0 d-flex flex-column justify-content-center align-items-center text-center" style="min-height: 400px;">
                  <h2 style="color: white; margin-bottom: 1rem;">Thank you for submitting!</h2>
                  <h3 style="color: #13AFE3;">We will contact you soon</h3>
                </div>`;
            }
          }
        })
        .catch((error) => {
          console.error("Submission failed:", error);
          alert("Something went wrong!");
          form
            .querySelectorAll("input, textarea")
            form.querySelectorAll("input, textarea, button").forEach((el) => el.disabled = false);
      submitButton.textContent = "Submit";
        });
    });
  });

    document.querySelectorAll("form.cta-form").forEach((form) => {
    const submitButton = form.querySelector(".contact-btn");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = {};
      form.querySelectorAll("input, textarea").forEach((input) => {
        formData[input.name] = input.value;
        input.disabled = true;
      });

      submitButton.textContent = "Submitting...";
      const endpoint = form.dataset.endpoint;
      // console.log("end", endpoint);

      axios
        .post(`/api/${endpoint}`, formData)
        .then((response) => {
          // Find the modal body to replace content
          const modalBody = form.closest(".modal-body");
          if (modalBody) {
            modalBody.innerHTML = `
              <div class="d-flex flex-column justify-content-center align-items-center text-center" style="min-height: 400px;">
                <h2 style="color: white; margin-bottom: 1rem;">Thank you for submitting!</h2>
                <h3 style="color: #13AFE3; margin-bottom: 2rem;">We will contact you soon</h3>
              </div>`;
          } else {
            // Fallback: try to find modal content
            const modalContent = form.closest(".modal-content");
            if (modalContent) {
              modalContent.innerHTML = `
                <div class="modal-header border-0 d-flex justify-content-end p-0 bg-transparent">
                  <button type="button" class="btn btn-secondary-blue-rounded" data-bs-dismiss="modal" aria-label="Close">
                    Close <img src="img/icons/cross-circle.png" alt="cross" class="ms-1 close-icon"/>
                  </button>
                </div>
                <div class="modal-body p-0 d-flex flex-column justify-content-center align-items-center text-center" style="min-height: 400px;">
                  <h2 style="color: white; margin-bottom: 1rem;">Thank you for submitting!</h2>
                  <h3 style="color: #13AFE3;">We will contact you soon</h3>
                </div>`;
            }
          }
        })
        .catch((error) => {
          console.error("Submission failed:", error);
          alert("Something went wrong!");
          form
            .querySelectorAll("input, textarea")
            .forEach((input) => (input.disabled = false));
          submitButton.textContent = "Submit";
        });
    });
  });
});
