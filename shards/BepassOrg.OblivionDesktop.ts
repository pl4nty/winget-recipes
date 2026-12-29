export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bepass-org',
		repo: 'oblivion-desktop',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/bepass-org/oblivion-desktop/releases/download/v{version}/oblivion-desktop-win-x64.exe',
		'https://github.com/bepass-org/oblivion-desktop/releases/download/v{version}/oblivion-desktop-win-ia32.exe',
		'https://github.com/bepass-org/oblivion-desktop/releases/download/v{version}/oblivion-desktop-win-arm64.exe',
	],
});
