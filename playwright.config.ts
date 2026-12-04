import {defineConfig,devices} from '@playwright/test'
export default defineConfig({
 testDir:'./tests',
 testMatch:'**/*.spec.ts',
 workers:2,
 use:{baseURL:process.env.DEMO_TEST_URL||'http://127.0.0.1:4173',launchOptions:{executablePath:process.env.DEMO_CHROMIUM},trace:'retain-on-failure'},
 webServer:process.env.DEMO_TEST_URL?undefined:{command:'npm exec vite preview -- --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false},
 projects:[{name:'desktop',use:{...devices['Desktop Chrome'],viewport:{width:1440,height:1000}}},{name:'tablet',use:{...devices['iPad Mini'],defaultBrowserType:'chromium'}},{name:'mobile',use:{...devices['Pixel 7']}}]
})
