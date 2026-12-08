<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
    data() {
      return {
        // layout
        gridColumns: 3 as Number,
        sidebarToggle: false as Boolean,
        // styling
        portfolioWidth: 60 as Number,
        portfolioWidthStringPercentage: "" as String,

        // content
        fanArt: ['blookie.webp', 'hometown-lake.webp', 'lechonk-and-swadloon.webp', 'queens-station.webp', 'hugh-morris.webp',
                'little-ghost-paint.webp', 'doctor-who.webp',] as Array<String>,
        paintings: ['moment-of-the-blessing.webp', 'duck-playground.webp'] as Array<String>,
        cardsInvitesPosters: ['adulting-card.webp', '18th-flowers-card.webp', 'christmas-card-commission-2026.webp',
                              'reece-card.webp', 'silly-goose-card.webp', '2-year-anniversary-card.webp',
                              'tufting-invite.webp', 'musical-poster.webp',] as Array<String>,
        stickers: ['anti-ai-stickers.webp', 'christmas-sticker-commission-2026.webp', 
                  'silly-goose-sticker.webp',] as Array<String>,
        characters: ['glass-case.webp', 'falling.webp', 'roof-monster.webp', 'aroace-cat.webp', 
                    'bi-pigeon.webp', 'enby-frog.webp', 'aahhhhhh.webp', 'cauldron.webp', 'lollipop.webp',
                    'ghost.webp', 'blood-moon.webp', 'pumpkin.webp', 'bat.webp', 'spider.webp', 'bauble.webp',
                    'exam.webp', 'radio.webp', 'messages.webp', 'book.webp', 'i-pod.webp', 'magnifying-glass.webp',
                    ] as Array<String>,
        other: ['recursive-brain.webp'] as Array<String>,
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
<!-- 
      <div class="sidebar">
        <a href="#fan-art">Fan Art</a>
        <a href="#paintings">Paintings</a>
        <a href="#cards-invites-posters">Cards, Invites and Posters</a>
        <a href="#stickers">Stickers</a>
        <a href="#characters">Characters</a>
        <a href="#other">Other</a>
      </div> -->

      <div class="main-page">
        <h1>Portfolio</h1>
        <p>Note: pieces may fit into multiple categories but will appear in their most prominent category.</p>
        
        <div class="nav-anchor" id="fan-art"></div>
        <h2>Fan Art</h2>
        <grid :columns="2" :gridWidthPercentage="portfolioWidth" :images="fanArt"></grid>

        <div class="nav-anchor" id="paintings"></div>
        <h2>Paintings</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="paintings"></grid>

        <div class="nav-anchor" id="cards-invites-posters"></div>
        <h2>Cards, Invites and Posters</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="cardsInvitesPosters"></grid>

        <div class="nav-anchor" id="stickers"></div>
        <h2>Stickers</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="stickers"></grid>

        <div class="nav-anchor" id="characters"></div>
        <h2>Characters</h2>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="characters"></grid>

        <div class="nav-anchor" id="other"></div>
        <h3>Other</h3>
        <grid :columns="gridColumns" :gridWidthPercentage="portfolioWidth" :images="other"></grid>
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
  top: -100px;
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

h2, h3 {
  width: v-bind('portfolioWidthStringPercentage');
  margin: auto;
  padding-top: 40px;
}

p {
  text-align: center;
}
</style>
