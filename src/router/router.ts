import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Portfolio from '../views/Portfolio.vue'
import Pricing from '../views/Pricing.vue'
import FAQs from '../views/FAQs.vue'
import ToS from '@/views/ToS.vue'
import Contact from '@/views/Contact.vue'
import NotFound from '../views/NotFound.vue'

const rootPath = '/commissions-portfolio'
const routes = [
{
    path: `${rootPath}/`,
    name: 'Home',
    component: Home
},
{
    path: `${rootPath}/portfolio`,
    name: 'Portfolio',
    component: Portfolio
},
{
    path: `${rootPath}/pricing`,
    name: 'Pricing',
    component: Pricing,
},
{
    path: `${rootPath}/FAQs`,
    name: 'FAQs',
    component: FAQs
},
{
    path: `${rootPath}/ToS`,
    name: 'ToS',
    component: ToS
},
{
    path: `${rootPath}/contact`,
    name: 'Contact',
    component: Contact
},
{ 
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound 

}]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router