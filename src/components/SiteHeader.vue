<script lang="ts">
    import { defineComponent } from 'vue'
    export default defineComponent({
        data() {
            return {
            };
        },

        methods: {
        }
    });
</script>

<template>
    <div id="header">
        <router-link id="logo" :to="{name: 'Home'}">AnT Art</router-link>

        <div id="header-options">
            <router-link class="header-option" :to="{name: 'Portfolio'}">Portfolio</router-link>
            <router-link class="header-option" :to="{name: 'Pricing'}">Rates and Pricing</router-link>
            <router-link class="header-option" :to="{name: 'FAQs'}">FAQs</router-link>
            <router-link class="header-option" :to="{name: 'ToS'}">Terms of Service</router-link>
            <router-link class="header-option" :to="{name: 'Contact'}">Contact Me</router-link>
        </div>
    </div>
</template>

<style scoped>
#header {
    display: flex;
    justify-content: space-between;
    width: 100%;
    min-height: 60px;
    box-shadow: var(--shadow-horizontal) var(--shadow-vertical) var(--shadow-blur) var(--shadow-color);
    border-bottom: 1px solid var(--border-grey);

}

#logo {
    padding: 10px;
    margin: 0px;
    font-family: "Just Another Hand", cursive;
    font-weight: 400;
    font-style: normal;
    font-size: 50px;
    text-decoration: none;
    color: black;
}

#header-options {
    display: flex;
}

.header-option {
    text-align: center;
    padding: 10px;
    padding-top: 20px;
    border-left: 1px solid var(--border-grey);
    text-decoration: none;
    color: black;
}

.header-option:hover {
    background-color: var(--dark-background-cream);
}

</style>