import './assets/main.css'

import { createApp } from 'vue'
import router from "./router/router.ts"
import App from './App.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import HeaderFooterPage from './components/HeaderFooterPage.vue'
import Grid from './components/Grid.vue'
import PricingBlock from './components/PricingBlock.vue'
import Accordion from './components/Accordion.vue'
import JumpTop from './components/JumpTop.vue'

const app = createApp(App)
app.component('site-header', SiteHeader)
app.component('site-footer', SiteFooter)
app.component('header-footer-page', HeaderFooterPage)
app.component('grid', Grid)
app.component('pricing-block', PricingBlock)
app.component('accordion', Accordion)
app.component('jump-top', JumpTop)
app.use(router).mount('#app')
