import { defineConfig, devices } from '@playwright/test'

const PORT = 4173

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  // Reduced motion by default: the Baby Alien intro locks scrolling for about 13s, so tests that page right
  // after load would wait for it. The intro and scroll lock tests opt back in with `no-preference`.
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure', reducedMotion: 'reduce' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'phone-393', use: { ...devices['Desktop Chrome'], viewport: { width: 393, height: 852 } } },
    { name: 'phone-412', use: { ...devices['Desktop Chrome'], viewport: { width: 412, height: 915 } } },
  ],
  webServer: {
    command: `bun run build && bun run preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // Fake key: tests mock the Web3Forms API, so no real email is ever sent.
    env: { VITE_WEB3FORMS_KEY: 'test-access-key' },
  },
})
