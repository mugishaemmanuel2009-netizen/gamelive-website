GameLive starter website — team registration update

OPEN ON WINDOWS
1. Download the ZIP file and find it in your Downloads folder.
2. Right-click the ZIP and choose “Extract All…”. Then choose a folder and click Extract.
3. Open the extracted “gamelive-starter” folder.
4. Double-click “index.html”. It should open in Chrome or Microsoft Edge.
5. Use the navigation at the top to open Live matches, Teams, Rankings, Highlights, or How it works.

REGISTER A TEAM
1. Open the Teams section.
2. Choose a team logo image (PNG, JPG, or WEBP; up to 2 MB).
3. Enter a team name and the manager’s name.
4. Choose DLS, eFootball, or FC Mobile, then click Register team.
5. The website checks for a duplicate team name among teams saved in this browser.

RANKINGS
Open Rankings and choose DLS, eFootball, or FC Mobile to see that game's separate table. New teams start with zero played, wins, draws, losses, and points. Match-result entry and automatic ranking updates are not connected yet.

IMPORTANT PROTOTYPE LIMITATIONS
- This is a frontend prototype. Team registrations are saved in the browser’s local storage on this laptop, not in a shared online database. Other people/devices will not see the same teams. The duplicate-name check therefore only covers registrations in this browser.
- To enforce globally unique team names, share registrations across devices, add manager accounts, and update rankings from match results, the next stage needs a backend database and server-side validation.
- Live broadcasting, real match video/audio, viewer accounts, chat, recordings, and automatic highlights are not connected yet. The preview cards are demonstrations only.
- This website uses abstract graphics and team-uploaded logos; it does not include real players’ photos or videos.

EDIT THE WEBSITE
Install Visual Studio Code, choose File → Open Folder, and select the extracted “gamelive-starter” folder. Main files: index.html (page structure), styles.css (design), app.js (team registration and interactions).
