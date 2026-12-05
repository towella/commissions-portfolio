<script lang="ts">
</script>

<template>
  <header-footer-page>
    <h1>FAQs</h1>

    <accordion :titleText="'How can I get in contact with you?'">
        <p>See the <i>"Contact Me"</i> page for more information. All my preferred contacts are listed there.</p>
        <p>For more information on my contacts policy see the <i>General</i> and <i>Communications</i> sections on the <i>Terms of Service</i> page.</p>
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
