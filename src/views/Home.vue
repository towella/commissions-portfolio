<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    data() {
      return {
        commissionsOpen: true as Boolean,
        recentWork: [["christmas-card-commission-2026.webp", "Christmas card with two people holding cats in front of a christmas tree"], 
                    ["moment-of-the-blessing.webp", "Divine creature tearing it's chest open, giving light to a small town"],
                    ["anti-ai-stickers.webp", "Several small anti-AI stickers"], 
                    ["lechonk-and-swadloon.webp", "The Pokemon Lechonk and Swadloon cuddled up under a tree in the sun"],] as Array<[String, String]>,
      };
    },

    async beforeMount() {
        // move to top of page
        document.body.scrollTop = 0; // For Safari
        document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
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

    <pricing-block :src="['./src/assets/no-ai.webp', 'Anti-ai icon']">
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

@media (max-width: 870px) {
  .commissions-indicator {
    border-width: 5px;
  }
}
</style>
