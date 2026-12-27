export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CherryHQ',
		repo: 'cherry-studio',
	},
	urls: [
		'https://github.com/CherryHQ/cherry-studio/releases/download/v{version}/Cherry-Studio-{version}-win-x64-setup.exe',
		'https://github.com/CherryHQ/cherry-studio/releases/download/v{version}/Cherry-Studio-{version}-win-arm64-setup.exe',
	],
});
