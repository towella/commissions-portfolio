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
    <h1>Portfolio</h1>

    <h2>Fan Art</h2>
    <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

    <h2>Paintings</h2>
    <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

    <h2>Cards</h2>
    <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

    <h2>Single Character/Object</h2>
    <h3>Complex Background</h3>
    <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>
    <h3>Simple Background</h3>
    <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>
    <h3>No Background</h3>
    <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="['./src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg', './src/assets/logo.svg']"></grid>

  </header-footer-page>
</template>

<style scoped>

h2, h3 {
  width: v-bind('portfolioWidthStringPercentage');
  margin: auto;
  padding-top: 40px;
}

</style>
