# Focus Tab 1.2.0

A React and Vite New Tab dashboard for Chrome. The included build is ready to load. Your original extension is still separate until you copy the files into its directory.

## Keep your current goal and extension identity

1. Commit your current work or back it up elsewhere. Keep the original extension installed in the same Chrome profile. Removing it can erase its data.
2. Extract the ZIP to a temporary folder. In your existing project, back up the previous ui folder outside the project, then copy this entire ui folder into its place. Copy icons to the project root. Use the new manifest or merge it into yours. Make sure it includes "permissions": ["storage"] and "chrome_url_overrides": { "newtab": "ui/dist/index.html" }. Preserve any other permissions and fields you need. A complete example manifest is included.
3. Reload the original Focus Tab card at chrome://extensions and press Ctrl+T. Loading another directory creates a separate installation with separate data.
4. Check a saved goal across two new tabs. Try Edit and Cancel, then dismiss a delete confirmation. Your old string goal is dated today on first load. Dated goals expire on the next local calendar day.

## Fresh install

Extract the ZIP. Open chrome://extensions, enable Developer mode, select Load unpacked, and choose the extracted Focus-Tab folder containing manifest.json. This starts with separate storage. No install command is needed for the included build.

## Develop on Windows

Use a recent Node.js LTS release (Node 24 recommended). Open your project root in VS Code and run these commands in the terminal.

    cd ui
    npm ci
    npm run dev

Open the address printed by Vite. Preview data uses the localStorage of that exact address. The extension uses chrome.storage.local. Data stays separate. No backend or account is required.

Stop Vite with Ctrl+C and run the following from ui after making changes.

    npm test
    npm run build

Reload your extension and open a new tab. Vite generates ui/dist. Edit ui/src. The Git ignore file excludes the build, so rebuild after a fresh clone. For distribution, the root manifest.json, icons folder, ui/dist tree and third-party notices are sufficient.

## Read the React code in this order

1. src/main.jsx renders App. src/App.jsx passes the date, preferences and saved state down as props.
2. src/hooks/useClock.js starts one interval and cleans it up when the component unmounts. Clock and Greeting share the same time.
3. src/components/DailyFocus.jsx keeps a temporary draft separate from the saved goal. Cancelling only discards the draft.
4. src/hooks/useDashboard.js loads data and listens for changes. src/lib/storage.js selects the correct storage API. The keys are dailyGoal, preferences, session, tasks and links.
5. src/lib/model.js contains pure functions for local dates and timer arithmetic. tests/dashboard.test.js tests these functions and a simulated Chrome storage adapter.
6. src/components/Timer.jsx calculates time remaining from a deadline. Closing the tab keeps the deadline. Reopen a tab to view the result and start a break manually. There are no background notifications.
7. Tasks persist until you remove them. The target icon copies a task into Daily Focus. The two entries can then be edited independently. Use the plus button beside shortcuts to manage up to five links.

The name is optional. Set your own under Settings. The logo is in ui/public/logo.webp. The theme and responsive styles are in ui/src/index.css.

## Clock controls

Click the time or the Clock button, or open Settings. Choose Digital, Flip or Analog and preview the current time with your preferred format. On an analog dial the 12/24 hour setting changes the small digital line. Show seconds adds a second hand and seconds to the readout. Save clock applies your choices to all tabs in the same profile. Cancel or Escape discards a preview. Reset clock followed by Save restores Digital, 24 hour, with seconds hidden.

The time follows your computer's time zone. Clock controls do not change session durations or the Pomodoro countdown. Source files are ui/src/components/Clock.jsx, Clock.css and ClockOptions.jsx. See ui/src/lib/clock.js for the time formatting and analog hand angles. Run npm test inside ui to check them.

## Release

Use the separate Store ZIP for submission. For a new release increment the version in manifest.json, rebuild, then package only manifest.json, icons, ui/dist and THIRD-PARTY-NOTICES.txt with manifest.json at ZIP root. The complete React source ZIP has an enclosing folder and is for development.
