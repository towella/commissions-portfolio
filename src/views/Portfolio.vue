<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    data() {
      return {
        // layout
        gridColumns: 3 as Number,
        // styling
        portfolioWidth: 60 as Number,
        portfolioWidthStringPercentage: "" as String,
      };
    },

    async beforeMount() {
      this.portfolioWidthStringPercentage = this.portfolioWidth.toString() + "%";
    },
  });
</script>

<template>
  <header-footer-page>
    <div class="page">

      <div class="sidebar">
        <a href="#fan-art">Fan Art</a>
        <a href="#paintings">Paintings</a>
        <a href="#cards">Cards</a>
        <a href="#single-character-object">Single Character/Object</a>
        <a class="sub-option" href="#single-character-object-complex-bg">Complex Background</a>
        <a class="sub-option" href="#single-character-object-simple-bg">Simple Background</a>
        <a class="sub-option" href="#single-character-object-no-bg">No Background</a>
      </div>

      <div class="main-page">
        <h1>Portfolio</h1>

        <div class="nav-anchor" id="fan-art"></div>
        <h2>Fan Art</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

        <div class="nav-anchor" id="paintings"></div>
        <h2>Paintings</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

        <div class="nav-anchor" id="cards"></div>
        <h2>Cards</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

        <div class="nav-anchor" id="single-character-object"></div>
        <h2>Single Character/Object</h2>

        <div class="nav-anchor" id="single-character-object-complex-bg"></div>
        <h3>Complex Background</h3>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>
        
        <div class="nav-anchor" id="single-character-object-simple-bg"></div>
        <h3>Simple Background</h3>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>
        
        <div class="nav-anchor" id="single-character-object-no-bg"></div>
        <h3>No Background</h3>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>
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
  width: 15%;
  height: 100%;
  margin-bottom: 20px;
  text-align: left;
}

/* https://www.geeksforgeeks.org/css/how-to-set-offset-an-html-anchor-element-to-adjust-fixed-header-in-css/ */
.nav-anchor {
  display: block;
  position: relative;
  top: -100px;
  visibility: hidden;
}

.main-page {
  width: 100%;
}

a {
  display: block;
  padding: 20px;
  color: black;
  text-decoration: none;
  border-bottom: 1px solid var(--border-grey);
  border-right: 1px solid var(--border-grey);
}

a:hover {
  color: white;
  background-color: var(--darkest-cream);
}

.sub-option {
  padding-left: 60px;
}

h2, h3 {
  width: v-bind('portfolioWidthStringPercentage');
  margin: auto;
  padding-top: 40px;
}
</style>
