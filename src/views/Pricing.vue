<script lang="ts">
  import { defineComponent } from 'vue';

  export default defineComponent({
      data() {
          return {
            nonHuman: ['./src/assets/art/roof-monster.webp', 'Beetle like monster on a roof in the dark'],
            headshot: ['./src/assets/art/aahhhhhh.webp', 'Bloodied face screaming through a mask'],
            // bust:
            full: ['./src/assets/art/hugh-morris.webp', 'Human full body \'mii\' character from the game Tomodachi Life'],
            noBg: ['./src/assets/art/exam.webp', 'Evil anthropomorphised exam 1930s cartoon with white background'],
            simpleBg: ['./src/assets/art/spider.webp', '1930s cartoon spider catching a fly on simple background'],
            complexBg: ['./src/assets/art/hometown-lake.webp', 'Kris and Susie from Deltarune at the hometown lake'],
            painting: ['./src/assets/art/moment-of-the-blessing.webp', 'Divine creature tearing it\'s chest open, giving light to a small town'],
            lineart: ['./src/assets/art/christmas-sticker-commission-2026.webp', 'Christmas sticker with two people holding cats in front of a christmas tree'],
            simpleCard: ['./src/assets/art/18th-flowers-card.webp', '18th birthday card with flowers and decorative front'],
            complexCard: ['./src/assets/art/adulting-card.webp', 'Messy prison cell with alcohol, drugs and other detritus'],
            posterInvite: ['./src/assets/art/musical-poster.webp', 'Poster for the musical \'But I Didn\'t\''],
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
    <div class="page">

      <div class="main-page">
        <h1 id="page-title">Rates and Pricing</h1>
        <nav>
          <!-- <a href="#non-human">Animal/Non-Humanoid Character/Object</a>
          <a href="#headshot">Headshot</a>
          <a href="#bust-waist-up">Partial Body</a>
          <a href="#full-body">Full Body</a>
          <a href="#no-bg">No Background/Single Sticker</a>
          <a href="#simple-bg">Simple Background</a>
          <a href="#complex-bg">Complex Background</a>
          <a href="#painting">Painting</a>
          <a href="#simple-card">Simple Card</a>
          <a href="#detailed-card">Complex Card</a>
          <a href="#poster-invite">Poster/Invite</a> -->
          <a href="#non-human">Characters</a>
          <a href="#simple-bg">Backgrounds</a>
          <a href="#painting">Styles</a>
          <a href="#simple-card">Cards</a>
          <a href="#poster-invite">Posters/Invites</a>
        </nav>
        <p class="info-text">Below you can find my pricing for the different parts of a commission! Choose your type and number of character(s) (if any), then select an art type (normal background, painting, card). Prices are subject to some negotiation.</p>
        <p class="info-text">If you have any questions about how pricing works please contact me! :)</p>

        <div class="nav-anchor" id="non-human"></div>
        <pricing-block :src="nonHuman[0]" :alt="nonHuman[1]">
          <h2>Animal/Non-Humanoid Character/Object</h2>
          <p>Base Price: $75 AUD</p>
          <p>An animal, anthro character or otherwise non-humanoid character. Alternatively, a single salient object. (Does not include background).</p>
        </pricing-block>

        <div class="nav-anchor" id="headshot"></div>
        <pricing-block :src="headshot[0]" :alt="headshot[1]">
          <h2>Headshot</h2>
          <p>Base Price: $75 AUD</p>
          <p>Headshot of a humanoid character or creature. Great for profile pictures! ($110 for a pair/couple pfp set) :)</p>
        </pricing-block>

        <div class="nav-anchor" id="bust-waist-up"></div>
        <pricing-block>
          <h2>Partial Body</h2>
          <p>Base Price: $100 AUD</p>
          <p>Bust or waist up image of a humanoid character or creature.</p>
        </pricing-block>

        <div class="nav-anchor" id="full-body"></div>
        <pricing-block :src="full[0]" :alt="full[1]">
          <h2>Full Body</h2>
          <p>Base Price: $125 AUD</p>
          <p>Full body image of a humanoid character or creature.</p>
        </pricing-block>

        <hr width="70%" color="grey" size="2">

        
        <div class="nav-anchor" id="no-bg"></div>
        <pricing-block :src="noBg[0]" :alt="noBg[1]">
          <h2 >No Background/Single Sticker</h2>
          <p>Base Price: Free</p>
          <p>Full white or transparent background.</p>
          <p>Good for stickers!</p>
        </pricing-block>

        <div class="nav-anchor" id="simple-bg"></div>
        <pricing-block :src="simpleBg[0]" :alt="simpleBg[1]">
          <h2>Simple Background</h2>
          <p>Base Price: $25 AUD</p>
          <p>A block colour background or very simple design.</p>
        </pricing-block>

        <div class="nav-anchor" id="complex-bg"></div>
        <pricing-block :src="complexBg[0]" :alt="complexBg[1]">
          <h2>Complex Background</h2>
          <p>Base Price: $175 AUD</p>
          <p>A fully drawn and rendered background.</p>
        </pricing-block>

        <hr width="70%" color="grey" size="2">

        <div class="nav-anchor" id="painting"></div>
        <pricing-block :src="painting[0]" :alt="painting[1]">
          <h2>Painting</h2>
          <p>Base Price: $380 AUD</p>
          <p>Includes a full background and single human or non-human character. Additional characters, humans, animals, etc may increase Base Price and time for completion. Exact Base Price may vary depending on size and complexity.</p>
        </pricing-block>

        <div class="nav-anchor" id="lineart"></div>
        <pricing-block :src="lineart[0]" :alt="lineart[1]">
          <h2>Lineart</h2>
          <p>Base Price: -40%</p>
          <p>Just a clean lineart with white or no background. No colour, rendering or lighting. Reduces the usual price by the stated %.</p>
        </pricing-block>

        <hr width="70%" color="grey" size="2">

        <div class="nav-anchor" id="simple-card"></div>
        <pricing-block :src="simpleCard[0]" :alt="simpleCard[1]">
          <h2>Simple Card</h2>
          <p>Base Price: $50 AUD</p>
          <p>Block/minimal background with a simple cover (e.g. text as shown) and an optional back cover element. Additional animals, humans and characters cost as previously indicated</p>
        </pricing-block>

        <div class="nav-anchor" id="detailed-card"></div>
        <pricing-block :src="complexCard[0]" :alt="complexCard[1]">
          <h2>Detailed Card</h2>
          <p>Base Price: $90 AUD</p>
          <p>Full front and back design including a background. Additional animals, humans and characters cost as previously indicated.</p>
        </pricing-block>

        <div class="nav-anchor" id="poster-invite"></div>
        <pricing-block :src="posterInvite[0]" :alt="posterInvite[1]">
          <h2>Poster/Invite</h2>
          <p>Base Price: $45 AUD</p>
          <p>Simple background with hand drawn title text, object/character of your choice (if desired) and with room for you to add custom text (not included).</p>
          <p>(Please Note: If the poster/invite is for use as an advertisement, this falls under commercial use within my ToS and will cost more as a result).</p>
        </pricing-block>
      </div>
    </div>
    <jump-top></jump-top>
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

.info-text {
  width: 80%;
  margin: 20px auto;
  text-align: center;
}

@media (max-width: 870px) {
  h2 {
    font-size: 20px;
  }
}
</style>
