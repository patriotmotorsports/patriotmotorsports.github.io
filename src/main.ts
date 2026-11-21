import { mount } from 'svelte'
import appCss from './app.css?inline'
import App from './App.svelte'

const style = document.createElement('style')
style.textContent = appCss
document.head.appendChild(style)

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
