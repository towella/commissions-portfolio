<script lang="ts">
</script>

<template>
  <header-footer-page>
    <div class="page">

      <!-- <div class="sidebar">
        <a href="#single-char-no-bg">Single Character (No Background)</a>
        <a href="#single-char-simple-bg">Single Character (Simple Background)</a>
        <a href="#single-char-complex-bg">Single Character (Complex Background)</a>
        <a href="#painting">Painting</a>
        <a href="#simple-card">Simple Card</a>
      </div> -->

      <div class="main-page">
        <h1 id="page-title">Rates and Pricing</h1>

        <div class="nav-anchor" id="single-char-no-bg"></div>
        <pricing-block src="./src/assets/logo.svg">
          <h2 >Single Character (No Background)</h2>
          <p>Price: $xx.xx</p>
          <p>Some description text</p>
        </pricing-block>

        <div class="nav-anchor" id="single-char-simple-bg"></div>
        <pricing-block src="./src/assets/logo.svg">
          <h2>Single Character (Simple Background)</h2>
          <p>Price: $xx.xx</p>
          <p>Some description text</p>
        </pricing-block>

        <div class="nav-anchor" id="single-char-complex-bg"></div>
        <pricing-block src="./src/assets/logo.svg">
          <h2>Single Character (Complex Background)</h2>
          <p>Price: $xx.xx</p>
          <p>Some description text</p>
        </pricing-block>

        <div class="nav-anchor" id="painting"></div>
        <pricing-block src="./src/assets/logo.svg">
          <h2>Painting</h2>
          <p>Price: $xx.xx</p>
          <p>Some description text</p>
        </pricing-block>

        <div class="nav-anchor" id="simple-card"></div>
        <pricing-block src="./src/assets/logo.svg">
          <h2>Simple Card</h2>
          <p>Price: $xx.xx</p>
          <p>Some description text</p>
        </pricing-block>
      </div>

    </div>
  </header-footer-page>
</template>

<style scoped>
.page {
  display: flex;
}

.sidebar {
  position: fixed;
  overflow-y: scroll;
  scrollbar-color: var(--darkest-cream) var(--dark-background-cream);
  /* Put scrollbar on the left of the element */
  direction: rtl;
  background-color: var(--dark-background-cream);
  min-width: 15%;
  max-width: 40%;
  width: fit-content;
  height: 90%;
  margin-bottom: 20px;
  text-align: left;
}

/* https://www.geeksforgeeks.org/css/how-to-set-offset-an-html-anchor-element-to-adjust-fixed-header-in-css/ */
.nav-anchor {
  display: block;
  position: relative;
  top: -120px;
  visibility: hidden;
}

.main-page {
  width: 100%;
}

a {
  display: block;
  padding: 25px;
  color: black;
  text-decoration: none;
  border-bottom: 1px solid var(--border-grey);
  border-right: 1px solid var(--border-grey);
}

a:hover {
  color: white;
  background-color: var(--darkest-cream);
}

@media (max-width: 710px) {
  h2 {
    font-size: 20px;
  }
}
</style>
