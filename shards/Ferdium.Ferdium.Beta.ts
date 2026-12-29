export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ferdium',
		repo: 'ferdium-app',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/ferdium/ferdium-app/releases/download/v{version}/Ferdium-win-AutoSetup-{version}-arm64.exe',
		'https://github.com/ferdium/ferdium-app/releases/download/v{version}/Ferdium-win-AutoSetup-{version}-x64.exe',
		'https://github.com/ferdium/ferdium-app/releases/download/v{version}/Ferdium-win-AutoSetup-{version}-ia32.exe',
	],
});
