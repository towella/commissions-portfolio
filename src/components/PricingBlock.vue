<script lang="ts">
    import { defineComponent } from 'vue';

    export default defineComponent({
        data() {
            return {
            };
        },

        props: {
            src: {type: String, required: true},
        }
    });
</script>

<template>
    <div class="block">
        <img :src="src">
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

@media (max-width: 710px) {
    .block {
        width: 80%;
    }
}
</style>