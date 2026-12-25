export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Heroic-Games-Launcher',
		repo: 'heroic-gogdl',
	},
	urls: [
		'https://github.com/Heroic-Games-Launcher/heroic-gogdl/releases/download/v{version}/gogdl_windows_x86_64.exe',
		'https://github.com/Heroic-Games-Launcher/heroic-gogdl/releases/download/v{version}/gogdl_windows_arm64.exe',
	],
});
