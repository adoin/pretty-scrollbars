import { createApp } from 'vue'
import { OverlayScrollbars, ClickScrollPlugin } from 'overlayscrollbars'
import 'virtual:uno.css'
import 'overlayscrollbars/overlayscrollbars.css'
import './styles/os-themes.css'
import App from './App.vue'

OverlayScrollbars.plugin(ClickScrollPlugin)

createApp(App).mount('#app')
