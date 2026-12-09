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
    <h1>FAQs</h1>

    <accordion :titleText="'Do you draw **blank**?'">
      <p>To see my content policy go to the <i>Content</i> section at the top of the <i>Terms of Service</i> page. If that still doesn't answer your question, feel free to contact me! :)</p>
    </accordion>

    <accordion :titleText="'How can I get in contact with you?'">
        <p>See the <i>"Contact Me"</i> page for more information. All my preferred contacts are listed there.</p>
        <p>For more information on my contacts policy see the <i>General</i> and <i>Communications</i> sections on the <i>Terms of Service</i> page.</p>
    </accordion>

    <accordion :titleText="'I really want a commission but I can\'t pay full price. Can I pay in a different way?'">
      <p>Yes! Pay what you can and we can definitely try to work out an equivelent exchange of some kind to cover the rest! I don't guarantee an agreement being reached but we can certainly try :)</p>
    </accordion>

    <accordion :titleText="'Can I commission multiple pieces at the same time?'">
      <p>Absolutely! Even if they're not related to each other. However it will take longer to complete since I'll be doing more work and they'll each be priced as usual unless otherwise specified/agreed upon.</p>
    </accordion>

    <accordion :titleText="'I have a problem/question about **section** of your ToS. What can I do?'">
      <p>Please feel free to contact me with any questions or inquiries you may have about my ToS. I'm more than happy to clear up questions and possibly negotiate about certain parts of it (depending on the section). Letting me know helps me improve it for future clients!</p>
    </accordion>

    <accordion :titleText="'I really like this specific piece from your portfolio. Can I buy it?'">
      <p>Unfortunately currently I don't have the means to sell prints or merch of my work and the usage rights for my personal work and previous commissions is not for sale. Feel free to ask for a work in my portfolio to be used as reference for a new commission though!</p>
    </accordion>

    <accordion :titleText="'I want to commission you, but I don\'t understand why you are so anti-AI'">
      <p>Short answer is, generative AI steals from artists. It is inherently incapable of creativity or originality by nature of its construction. It is disasterous on an environmental level as well as a social level. Arguing that AI stealing from artists is equivalent to human inspiration missess the critical human layer that all ideas, experiences, beliefs and feelings are transformed through prior to being presented as art, that AI has no ability to reproduce, that creates the distinction between direct theft and inspiration.</p>
    </accordion>

    <accordion :titleText="'As part of a commission am I going to receive the .psd/.kra/.prc file?'">
      <p>No, for all commissions I retain ownership of the original art file(s) both for my own records/reference and for the ability to assert my authorship of the work if required. If you require the original file for a specific reason, let me know and I may be able to either give you just the layers you need or otherwise resolve your request :)</p>
    </accordion>
  </header-footer-page>
</template>

<style scoped>
/* Accordion from https://www.geeksforgeeks.org/css/css-accordion-menu/ */
/* and https://codepen.io/alvarotrigo/pen/dyJbqpd */

/* Style the labels as buttons */
label {
    display: block;
    width: 80%;
    margin: auto;
    margin-bottom: 8px;
    padding: 10px 20px;
    background-color: var(--darkest-cream);
    color: white;
    cursor: pointer;
    border-radius: 3px;
}

/* Hide the buttons */
input {
  display: none;
}

input:checked {
  +label {
    background-color: var(--shadow-color);

    /* Show content */
    +.drop-content {
      display: block;
      /* I know its bad I'm sorry idk how to do it otherwise */
      max-height: 100%;
      transition: max-height 2s;
    }
  }
}

/* Hide content by default */
.drop-content {
  display: block;
  width: 80%;
  max-height: 0px;
  overflow: hidden;
  margin: auto;
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid var(--border-grey);
  border-top: none;
  border-radius: 0 0 5px 5px;
  transition: max-height 0.5s;
}
</style>
