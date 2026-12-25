export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ferdium',
		repo: 'ferdium-app',
	},
	urls: [
		'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-arm64.exe',
		'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-ia32.exe',
		'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-x64.exe',
	],
});
