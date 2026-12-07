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
        <div id="logo-wrapper">
            <router-link id="logo" :to="{name: 'Home'}">AnT Art</router-link>
            <a id="handle" href="https://www.instagram.com/_ant_art__">@_AnT_Art__</a>
        </div>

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

#logo-wrapper {
    display: flex;
    flex-direction: column;
    padding: 10px;
    margin: 0px;
}

#logo {
    font-family: "Just Another Hand", "comic sans";
    font-weight: 400;
    font-style: normal;
    font-size: 50px;
    text-decoration: none;
    color: black;
}

#handle {
    font-weight: 300;
    font-size: 15px;
    margin: 0;
    text-decoration: none;
}

#header-options {
    display: flex;
}

.header-option {
    text-align: center;
    padding: 10px;
    padding-top: 30px;
    border-left: 1px solid var(--border-grey);
    text-decoration: none;
    color: black;
}

.header-option:hover {
    background-color: var(--dark-background-cream);
}

</style>