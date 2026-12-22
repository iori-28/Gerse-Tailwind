// Set this to the deployed Gerse-React URL (e.g. 'https://example.com') and every store link follows.
// While it is empty, the links keep their href: the public Gerse-React repository.
const STORE_URL = ''

if (STORE_URL) {
  document.querySelectorAll('[data-store-path]').forEach((link) => {
    link.href = new URL(link.dataset.storePath, STORE_URL)
  })
}

// Theme: the inline script in <head> sets the first theme, this only handles the toggle.
const root = document.documentElement
const themeToggle = document.querySelector('#theme-toggle')
const showThemeState = () => themeToggle.setAttribute('aria-pressed', root.classList.contains('dark'))

themeToggle.addEventListener('click', () => {
  const isDark = root.classList.toggle('dark')
  try { localStorage.setItem('gameverse-theme', isDark ? 'dark' : 'light') } catch { /* storage blocked */ }
  showThemeState()
})
showThemeState()

// Mobile menu
const menu = document.querySelector('#menu')
const menuToggle = document.querySelector('#menu-toggle')
const setMenu = (open) => {
  menu.classList.toggle('hidden', !open)
  menuToggle.setAttribute('aria-expanded', open)
}

menuToggle.addEventListener('click', () => setMenu(menu.classList.contains('hidden')))
menu.addEventListener('click', (event) => event.target.closest('a') && setMenu(false))
matchMedia('(min-width: 48rem)').addEventListener('change', () => setMenu(false))
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menu.classList.contains('hidden')) return
  setMenu(false)
  menuToggle.focus()
})

// Newsletter demo: checks the address in the browser and sends nothing.
const form = document.querySelector('#newsletter-form')
const email = document.querySelector('#email')
const message = document.querySelector('#email-message')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const valid = email.checkValidity()
  email.setAttribute('aria-invalid', !valid)
  message.textContent = valid
    ? 'That address works. Demo only — no email stored.'
    : 'Enter a full email address, such as nama@example.com.'
  if (valid) form.reset()
  else email.focus()
})
