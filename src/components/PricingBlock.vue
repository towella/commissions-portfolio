<script lang="ts">
    import { defineComponent } from 'vue';
    import { publicPath } from '../../vite.config'

    export default defineComponent({
        data() {
            return {
                pathToPublic: publicPath,
            };
        },

        props: {
            src: String,
            alt: String,
        }
    });
</script>

<template>
    <div class="block">
        <img v-if="src" :src="pathToPublic+src" :alt="alt">
        <div>
            <slot></slot>
        </div>
    </div>
</template>

<style scoped>
.block {
    display: flex;
    width: 60%;
    margin: 50px auto;
    padding: 30px;
    background-color: var(--dark-background-cream);
    border-radius: 10px;
}

img {
    margin-right: 30px;
    max-width: 40%;
}

@media (max-width: 870px) {
    .block {
        width: 80%;
    }
}
</style>