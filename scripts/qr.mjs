import fs from 'node:fs'
import qrcode from 'qrcode-generator'
const html=fs.readFileSync('guide.html','utf8')
const url=html.match(/property="og:url" content="([^"]+)"/)[1]
const qr=qrcode(0,'M')
qr.addData(url)
qr.make()
fs.writeFileSync('assets/guide-qr.svg',qr.createSvgTag(6,24))
