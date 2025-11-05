
import { App } from 'vue'
import SnowEffect from './SnowEffect.vue'

export default SnowEffect

export const install = (app: App) => {
  app.component('SnowEffect', SnowEffect)
}
