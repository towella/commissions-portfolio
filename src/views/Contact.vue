<script lang="ts">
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
        <p id="email-contact">EMAIL@gmail.com</p>
      </div>
    </div>
  </header-footer-page>
</template>

<style scoped>
.contacts {
  display: flex;
  width: 80%;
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

#instagram-contact {
  margin-left: 10px;
}
</style>
