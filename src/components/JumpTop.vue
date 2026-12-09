<script lang="ts">
    import { defineComponent } from 'vue';

    export default defineComponent({
        data() {
            return {
            };
        },

        // https://stackoverflow.com/questions/45822150/how-to-listen-to-the-window-scroll-event-in-a-vuejs-component
        async beforeMount() {
            window.addEventListener('scroll', this.handleScroll);
        },

        async beforeUnmount() {
            window.removeEventListener('scroll', this.handleScroll);
        },

        methods: {
            // https://www.w3schools.com/howto/howto_js_scroll_to_top.asp
            async handleScroll (event: Event) {
                let jumpTopButton = document.getElementById("jump-to-top")!;
                if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                    jumpTopButton.style.display = "block";
                } else {
                    jumpTopButton.style.display = "none";
                }
            },

            async jumpTop() {
                document.body.scrollTop = 0; // For Safari
                document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
            } 
        }
    });
</script>

<template>
    <button v-on:click="jumpTop" id="jump-to-top">↑</button>
</template>

<style scoped>
    button {
        display: none;
        position: fixed;
        bottom: 1%;
        right: 1%;
        padding: 10px;
        font-size: 30px;
        font-weight: bold;
        border-radius: 10px;
        background-color: var(--dark-background-cream);
    }
</style>