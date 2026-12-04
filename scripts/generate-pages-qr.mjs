import QRCode from 'qrcode'

const pages = new URL(process.env.PAGES_URL)
if (pages.protocol !== 'https:' || pages.username || pages.password) {
  throw new Error('PAGES_URL must be the public HTTPS address for this site.')
}
pages.pathname = pages.pathname.replace(/\/?$/, '/')
pages.search = ''
pages.hash = '/memorial/samuel-whitaker'
await QRCode.toFile('dist/samuel-whitaker-qr.png', pages.href, {
  width: 720,
  margin: 4,
  errorCorrectionLevel: 'M',
})
