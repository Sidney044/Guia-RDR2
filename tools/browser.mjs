import {chromium} from 'playwright-core'
import {existsSync} from 'node:fs'
export const browser=()=>chromium.launch({executablePath:[process.env.BROWSER_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium'].find(x=>x&&existsSync(x)),headless:true})
