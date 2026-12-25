export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FreesmTeam',
		repo: 'FreesmLauncher',
		method: 'api-list',
		tagRegex: /^(?=\d+\.\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/FreesmTeam/FreesmLauncher/releases/download/{github.rawTag}/FreesmLauncher-Windows-MSVC-Setup-{version}.exe',
		'https://github.com/FreesmTeam/FreesmLauncher/releases/download/{github.rawTag}/FreesmLauncher-Windows-MSVC-arm64-Setup-{version}.exe',
	],
});
