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
        fanArt: [['blookie.webp', 'Napstablook from Undertale listening to music on the floor'], 
                ['hometown-lake.webp', 'Kris and Susie from Deltarune at the hometown lake'], 
                ['lechonk-and-swadloon.webp', 'The Pokemon Lechonk and Swadloon cuddled up under a tree in the sun'], 
                ['queens-station.webp', "Little Ghost and Quirrel from Hollow Knight sitting at Queen's Station"],
                ['skulltula.webp', "The Skulltula enemy from the game Zelda: Ocarina of Time"],
                ['hugh-morris.webp', "Hugh Morris from the game Tomodachi Life"],
                ['little-ghost-paint.webp', 'Painting of Little Ghost from Hollow Knight'],
                ['doctor-who.webp', 'The TARDIS from Doctor Who flies through the Time Vortex'],] as Array<[String, String]>,
        paintings: [['moment-of-the-blessing.webp', "Divine creature tearing it's chest open, giving light to a small town"],
                ['duck-playground.webp', 'Autumnal tree below a cloudy sky surrounded by greenery']] as Array<[String, String]>,
        cardsInvitesPosters: [['adulting-card.webp', 'Messy prison cell with alcohol, drugs and other detritus'],
                ['18th-flowers-card.webp', '18th birthday card with flowers and decorative front'],
                ['christmas-card-commission-2026.webp', 'Christmas card with two people holding cats in front of a christmas tree'],
                ['reece-card.webp', 'Heavy metal band style text on the back of a card, and a hippo with drum sticks on the front'],
                ['silly-goose-card.webp', '1930s cartoon goose card with happy birthday text'],
                ['2-year-anniversary-card.webp', 'Personalised 2 year anniversary card'],
                ['tufting-invite.webp', '18th birthday tufting party invitation'],
                ['musical-poster.webp', "Poster for the musical 'But I Didn't'"],] as Array<[String, String]>,
        stickers: [['anti-ai-stickers.webp', 'Several small anti-AI stickers'], 
                ['christmas-sticker-commission-2026.webp', 'Christmas sticker with two people holding cats in front of a christmas tree'], 
                ['silly-goose-sticker.webp', '1930s cartoon goose stick with text'],] as Array<[String, String]>,
        characters: [['glass-case.webp', 'Person trapped in a glass case on a busy street'],
                ['falling.webp', 'Person falling through an abstract void below two circular windows'],
                ['roof-monster.webp', 'Beetle like monster on a roof in the dark'],
                ['aroace-cat.webp', 'Cat coloured with the aroace flag colours'], 
                ['bi-pigeon.webp', 'Pigeon coloured with the bisexual flag colours'],
                ['enby-frog.webp', 'Frog coloured with the non-binary flag colours'],
                ['aahhhhhh.webp', 'Bloodied face screaming through a mask'],
                ['cauldron.webp', '1930s cartoon cauldron on simple background'],
                ['lollipop.webp', '1930s cartoon lollipop on simple background'],
                ['ghost.webp', '1930s cartoon ghost on simple background'],
                ['blood-moon.webp', '1930s cartoon bleeding moon on simple background'],
                ['pumpkin.webp', '1930s cartoon pumpkin on simple background'],
                ['bat.webp', '1930s cartoon humanoid bat on simple background'],
                ['spider.webp', '1930s cartoon spider catching a fly on simple background'],
                ['bauble.webp', '1930s cartoon dazed bauble on simple background'],
                ['brain-frog.webp', 'An unhappy mutated frog with a brain hanging out of its back'],
                ['exam.webp', '1930s cartoon exam on white'],
                ['radio.webp', '1930s cartoon radio on white'],
                ['messages.webp', '1930s cartoon message bubble on white'],
                ['book.webp', '1930s cartoon book on white'],
                ['i-pod.webp', '1930s cartoon I-Pod on white'],
                ['magnifying-glass.webp', '1930s cartoon magnifying glass on white'],
                    ] as Array<[String, String]>,
        other: [['recursive-brain.webp', 'A brain inside of two encircling curved arrows']] as Array<[String, String]>,
      };
    },

    async beforeMount() {
      this.portfolioWidthStringPercentage = this.portfolioWidth.toString() + "%";
      // move to top of page
      document.body.scrollTop = 0; // For Safari
      document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
    },
  });
</script>

<template>
  <header-footer-page>
    <div class="page">

      <div class="main-page">
        <h1>Portfolio</h1>
        <nav>
          <a href="#fan-art">Fan Art</a>
          <a href="#paintings">Paintings</a>
          <a href="#cards-invites-posters">Cards, Invites and Posters</a>
          <a href="#stickers">Stickers</a>
          <a href="#characters">Characters</a>
          <a href="#other">Other</a>
        </nav>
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
    <jump-top></jump-top>
  </header-footer-page>
</template>

<style scoped>

.page {
  display: flex;
}

nav {
  display: flex;
  flex-wrap: wrap;
  width: 80%;
  margin: auto;
  justify-content: center;
}

a {
  margin: 10px;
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

h2, h3 {
  width: v-bind('portfolioWidthStringPercentage');
  margin: auto;
  padding-top: 40px;
}

p {
  text-align: center;
}
</style>
