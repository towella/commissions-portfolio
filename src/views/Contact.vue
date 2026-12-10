<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
      data() {
          return {
          };
      },

      async beforeMount() {
        // move to top of page
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
      },
  });
</script>

<template>
  <header-footer-page>
    <h1>Contact Me</h1>
    <div class="contacts">
      <div class="contact">
        <img id="instagram-img" src="../assets/icons/instagram.webp" alt="Instagram logo">
        <a id="instagram-contact" href="https://www.instagram.com/_ant_art__">@_AnT_Art__</a>
      </div>
      <div class="contact">
        <img id="gmail-img" src="../assets/icons/gmail.webp" alt="Gmail logo">
        <a id="email-contact" href="mailto:antartcommissions@gmail.com">antartcommissions@gmail.com</a>
      </div>
    </div>
  </header-footer-page>
</template>

<style scoped>
.contacts {
  display: flex;
  max-width: 80%;
  flex-flow: row wrap;
  margin: auto;
  padding: 20px;
  justify-content: space-evenly;
  background-color: var(--dark-background-cream);
  border-radius: 10px;
}

.contact {
  display: flex;
  align-items: center;
  margin: 10px;
}

img {
  width: 80px;
  margin: 10px;
  margin-right: 20px;
}

a {
  margin-left: 10px;
}

@media (max-width: 870px) {
  .contact {
    padding: 0;
  }

  a {
    font-size: 15px;
    margin: 0;
  }

  img {
    max-width: 40px;
    margin-left: 0;
  }
}
</style>
