# LCDirectLAN - Change Logs

LCDirectLAN is a mod for Lethal Company built around BepInEx that fixes and enhances LAN lobbies without interfering with the Steam-networked lobbies.

The change logs are organized in reverse chronological order, with the latest release at the top.
Dates are in the format of `YYYY-MM-DD` (Year-Month-Day).

----
## [1.2.0] - 2026-11-12
Private fork by SleepyMiles, for playing with friends. Not an official release.
- New **Remember** setting (on by default): the join window opens with the address and port you joined last, and the address is saved every time you connect. While it is on, `HideRawJoinData` and `RememberLastJoinSettings` are not used.
- Your username is saved when you join and when you host, and the host window shows it in its box.
- **One name for hosting and joining** (on by default): changing your name in one window changes it in the other, so mods that save things per player name (AdvancedCompany on LAN) see you as the same player either way. A name that was only set on one side is copied to the other the first time.
- The host window remembers **Local only / Allow remote connections** (the game went back to Local only every time).
- `Custom Username` is now on by default for new installs.

## [1.1.3] - 2024-04-07
- Fix unable to host when HostUsernameInput is false or unavailable

## [1.1.2] - 2024-04-07
- Fix prevents hosting and join dialog crashes if CreateHostUsernameInput is disabled or unavailable
- Added maintainers guide, I forgot what to do when trying to release a new version XD

## [1.1.1] - 2024-04-06
- Fix invalid port error when the server port input on join window is empty instead of defaulting to config value
- Added username input field for changing host username in-game on the host configuration window
- Fix latency patch throwing errors when PlayerController is being destroyed (user left the game)

## [1.1.1] - 2024-04-06
- Fix invalid port error when the server port input on join window is empty instead of defaulting to config value
- Added username input field for changing host username in-game on the host configuration window
- Fix latency patch throwing errors when PlayerController is being destroyed (user left the game)

## [1.1.0] - 2024-02-21
- IPv6 hosting and join support
- AAAA DNS Record support for IPv6, SRV support for IPv4 and IPv6 (Adjustable Priority in config)
- Fix invisible join settings window after accidentally clicking host weekly challange
- Fix LatencyRPC timing issues, add alternate latency source
- Fix wrong NetworkManager instance check
- Migrate to .NET Standard 2.1
- Avoid SocketTImeout crash
- Fix HideJoinData doesn't protect config leak
- Add option to disable Latency HUD when hosting
- Use Late Inject to further guard messing up Online mode

## [1.0.0] - 2024-02-09
- Initial release