<script lang="ts">
    import { defineComponent } from 'vue'

    let accordionUid: number = 0;

    export default defineComponent({
        data() {
        return {
            uid: "" as string,
        }
        },

        // Create equivalent of static class uid incrementor
        // https://stackoverflow.com/questions/34950867/how-to-set-a-unique-id-for-each-component-instance
        // https://github.com/vuejs/vue/issues/5886
        async beforeMount() {
            this.uid = accordionUid.toString();
            accordionUid += 1;
        },

        props: {
        titleText: String,
        }
    });
</script>

<template>
    <input type="checkbox" :id="uid">
        <label :for="uid">{{titleText}}</label>
        <div class="drop-content">
            <slot></slot>
        </div>
    </input>
</template>

<style scoped>
/* Accordion from https://www.geeksforgeeks.org/css/css-accordion-menu/ */
/* and https://codepen.io/alvarotrigo/pen/dyJbqpd */

/* Style the labels as buttons */
label {
    display: flex;
    justify-content: space-between;
    width: 80%;
    margin: auto;
    margin-bottom: 8px;
    padding: 10px 20px;
    background-color: var(--darkest-cream);
    color: white;
    cursor: pointer;
    border-radius: 3px;

    &::after {
      content: "\276F";
      width: 1em;
      height: 1em;
      text-align: center;
      transition: all .35s;
    }
}

/* Hide the buttons */
input {
  display: none;
}

input:checked {
    +label {
        background-color: var(--shadow-color);

        &::after {
            transform: rotate(90deg);
        }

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