<script lang="ts">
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
