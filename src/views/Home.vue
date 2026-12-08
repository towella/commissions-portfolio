<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    data() {
      return {
        commissionsOpen: true as Boolean,
        recentWork: ["christmas-card-commission-2026.webp", "moment-of-the-blessing.webp",
                    "anti-ai-stickers.webp", "lechonk-and-swadloon.webp"] as Array<String>,
      };
    },

    props: {
      src: {type: String, required: true},
    }
  });
</script>

<template>
  <header-footer-page>
    <div class="commissions-indicator" id="commissions-open" v-if="commissionsOpen">
      <h1>Commissions</h1>
      <h1>OPEN!!!</h1>
    </div>
    <div class="commissions-indicator" id="commissions-closed" v-else>
      <h1>Commissions</h1>
      <h1>CLOSED :(</h1>
    </div>

    <h2>Recent Work:</h2>
    <grid id="recents" :columns="recentWork.length" :gridWidthPercentage="90" :images="recentWork" />

    <pricing-block src="./src/assets/no-ai.webp">
      <div id="ai-disclaimer-centerer">
        <p>AnT Art is strongly and proudly anti generative AI in all its forms.</p>
      </div>
    </pricing-block>
  </header-footer-page>
</template>

<style scoped>
.commissions-indicator {
  width: fit-content;
  min-width: 30%;
  margin: 30px auto;
  padding: 20px;
  font-size: 25px;
  border-width: 8px;
  border-style: solid;
  border-radius: 25px;
}

#commissions-open {
  color: var(--open);
  border-color: var(--open);
}

#commissions-closed {
  color: var(--closed);
  border-color: var(--closed);
}

h2 {
  width: 80%;
  margin: auto;
  margin-top: 30px;
}

#recents {
  margin-bottom: 50px;
}

#ai-disclaimer-centerer {
  display: flex;
  height: 100%;
  align-items: center;
}

@media (max-width: 710px) {
  .commissions-indicator {
    border-width: 5px;
  }
}
</style>
