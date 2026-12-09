<script lang="ts">
    import { defineComponent } from 'vue'
    export default defineComponent({
        data() {
            return {
                commsOpen: true as Boolean,
            };
        },

        methods: {
        }
    });
</script>

<template>
    <div id="normal-header">
        <div id="logo-wrapper">
            <router-link id="logo" :to="{name: 'Home'}">AnT Art</router-link>
            <a id="handle" href="https://www.instagram.com/_ant_art__">@_AnT_Art__</a>
        </div>

        <nav id="header-options">
            <p v-if="commsOpen" class="commissions-indicator" id="open">Comms OPEN!</p>
            <p v-else class="commissions-indicator" id="closed">Comms Closed :(</p>
            <router-link class="header-option" :to="{name: 'Portfolio'}">Portfolio</router-link>
            <router-link class="header-option" :to="{name: 'Pricing'}">Rates and Pricing</router-link>
            <router-link class="header-option" :to="{name: 'FAQs'}">FAQs</router-link>
            <router-link class="header-option" :to="{name: 'ToS'}">Terms of Service</router-link>
            <router-link class="header-option" :to="{name: 'Contact'}">Contact Me</router-link>
        </nav>
    </div>

    <div id="minimal-header">
         <div id="logo-wrapper">
            <router-link id="logo" :to="{name: 'Home'}">AnT Art</router-link>
            <a id="handle" href="https://www.instagram.com/_ant_art__">@_AnT_Art__</a>
        </div>

        <div id="right-header-wrapper">
            <p v-if="commsOpen" class="commissions-indicator" id="open">Comms OPEN!</p>
            <p v-else class="commissions-indicator" id="closed">Comms Closed :(</p>
            <!-- Hamburger -->
            <input id="toggle" type="checkbox"></input>

            <label for="toggle" class="hamburger">
                <div class="top-bun"></div>
                <div class="meat"></div>
                <div class="bottom-bun"></div>
            </label>

            <div class="nav">
                <div class="nav-wrapper">
                    <nav>
                        <router-link class="header-option" :to="{name: 'Home'}">Home</router-link>
                        <router-link class="header-option" :to="{name: 'Portfolio'}">Portfolio</router-link>
                        <router-link class="header-option" :to="{name: 'Pricing'}">Rates and Pricing</router-link>
                        <router-link class="header-option" :to="{name: 'FAQs'}">FAQs</router-link>
                        <router-link class="header-option" :to="{name: 'ToS'}">Terms of Service</router-link>
                        <router-link class="header-option" :to="{name: 'Contact'}">Contact Me</router-link>
                    </nav>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
#normal-header {
    display: flex;
    justify-content: space-between;
    width: 100%;
    min-height: 60px;
    box-shadow: var(--shadow-horizontal) var(--shadow-vertical) var(--shadow-blur) var(--shadow-color);
    border-bottom: 1px solid var(--border-grey);

}

#minimal-header {
    display: none;
}

#right-header-wrapper {
    display: flex;
    align-items: center;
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

.commissions-indicator {
    border-width: 3px;
    border-style: solid;
    border-radius: 10px;
    text-align: center;
    padding: 8px;
    margin-right: 10px;
}

#open {
    color: var(--open);
    border-color: var(--open);
}

#closed {
    color: var(--closed);
    border-color: var(--closed);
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

@media (max-width: 870px) {
    #normal-header {
        display: none;
    }

    #minimal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        min-height: 60px;
        box-shadow: var(--shadow-horizontal) var(--shadow-vertical) var(--shadow-blur) var(--shadow-color);
        border-bottom: 1px solid var(--border-grey);
    }

    /* Hamburger menu adapted from https://codepen.io/alvarotrigo/pen/poWRrQW */

    #toggle {
        display: none;
    }

    /* Hamburger */
    .hamburger {
        display: block;
        z-index: 5;
        margin: 0 20px;
    }

    .hamburger div {
        width: 2em;
        height: 4px;
        border-radius: 3px;
        background-color: black;
        margin-top: 4px;
        transition: all 0.3s ease-in-out;
    }

    /* Nav Styles */
    .nav {
        position: fixed;
        width: 100%;
        height: 100vh;
        background-color: var(--dark-background-cream);
        top: -100%; left: 0; right: 0; bottom: 0;
        overflow: wrap;
        transition: all 0.3s ease-in-out;
        transform: scale(0);
    }

    .nav-wrapper {
        position: relative;
        overflow: wrap;
        height: 100vh;
    }

    nav {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        margin-top: 15%;
        text-align: left;
        height: 75%;
        overflow: wrap;
    }

    .header-option {
        display: block;
        text-decoration: none;
        color: black;
        font-size: 25px;
        transition: color 0.2s ease-in-out;
        border: none;
    }
    .header-option:before {
        content: '';
        height: 0;
        position: absolute;
        width: 0.25em;
        background-color: white;
        left: -0.5em;
        transition: all 0.2s ease-in-out;
        border-radius: 5px;
    }
    .header-option:hover {
        color: white;
    }
    .header-option:hover:before {
        height: 100%;
    }

    /* Animations */
    #toggle:checked + .hamburger .top-bun {
        transform: rotate(-45deg);
        margin-top: 20px;
    }
    #toggle:checked + .hamburger .bottom-bun {
        opacity: 0;
        transform: rotate(45deg);
    }
    #toggle:checked + .hamburger .meat {
        transform: rotate(45deg);
        margin-top: -5px;
    }

    #toggle:checked + .hamburger + .nav {
        top: 0;
        transform: scale(1);
    }
}

</style>