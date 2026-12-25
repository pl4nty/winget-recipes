export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gristlabs',
		repo: 'grist-desktop',
	},
	urls: [
		'https://github.com/gristlabs/grist-desktop/releases/download/v{version}/grist-desktop-{version}-win-x64.exe',
		'https://github.com/gristlabs/grist-desktop/releases/download/v{version}/grist-desktop-{version}-win-x64.zip',
	],
});
