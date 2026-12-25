export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'godotlauncher',
		repo: 'launcher',
	},
	urls: [
		'https://github.com/godotlauncher/launcher/releases/download/v{version}/Godot_Launcher-{version}-win_arm64.exe',
		'https://github.com/godotlauncher/launcher/releases/download/v{version}/Godot_Launcher-{version}-win_x64.exe',
	],
});
