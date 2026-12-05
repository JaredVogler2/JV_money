# Try or host the JV Money demo

## Open the hosted demo

Visit [finance.jaredvogler.com](https://finance.jaredvogler.com/) in a desktop or mobile browser. Browse the five tabs using the supplied fictional balances, activity and forecast. The demo doesn’t require sign-in, bank access or API keys. Its Ask screen shows sample answers.

## Add the demo to your phone

Open [the hosted demo](https://finance.jaredvogler.com/) or your own HTTPS copy on your phone before following these steps. The Home Screen icon opens the web app at that URL. Keep an internet connection when using it.

### iPhone

1. Open the site in Safari.
2. Tap **Share**, or open the Page Menu and tap **Share**.
3. Tap **Add to Home Screen**. If it’s missing, scroll down and look under **Edit Actions**.
4. Turn on **Open as Web App** if shown, then tap **Add**. Tap the JV Money icon on your Home Screen to open it.

[Apple’s Safari Home Screen instructions](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/ios)

### Android

1. Open the site in Chrome.
2. Open the three-dot menu and look for **Install app**, **Install and create shortcut**, or **Add to Home screen**. The wording depends on the browser version.
3. Confirm the install or shortcut, then open JV Money from your Home Screen.

[Google’s Android web app instructions](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid)

This is a web app. The Home Screen steps work without an App Store or Play Store download.

## Run your own copy on a computer

1. Accept the repository owner’s invitation in the GitHub account that received it. Confirm that account can open the [private JV Money repository](https://github.com/JaredVogler2/JV_money). The hosted demo is available to anyone with its URL.
2. Install [Node.js 24 LTS](https://nodejs.org/en/download), which includes npm, and Git. Sign in to your Git client with the GitHub account that accepted the invitation.
3. Clone and start the project from a terminal.

   ```sh
   git clone https://github.com/JaredVogler2/JV_money.git
   cd JV_money
   npm ci
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) on that computer. Leave the terminal running while using the app. The default demo needs no `.env.local` file or service credentials.

## Host an HTTPS copy

1. Use a host that can run a Next.js app on Node.js 24.
2. Set the following on your host, replacing the example origin with your own HTTPS origin.

   ```dotenv
   APP_MODE=demo
   LIVE_BANKING_ENABLED=false
   APP_ORIGIN=https://demo.example.com
   AI_MODE=none
   ```

3. To link your copy to its own source, optionally set `APP_SOURCE_REPOSITORY` to your GitHub HTTPS repository URL, such as `https://github.com/your-account/your-repo`. Omit it to keep the upstream link. GitHub controls who can view the linked repository.
4. Install with `npm ci`, build with `npm run build`, and use `npm start` where the host requires a start command.
5. Open your HTTPS URL on your phone and follow the [Home Screen steps](#add-the-demo-to-your-phone) to create an icon for your copy.

Your copy serves the same synthetic dataset. It does not need a database, auth tenant, bank account or model provider.
