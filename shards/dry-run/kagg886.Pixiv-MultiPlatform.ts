export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'magic-cucumber',
		repo: 'Pixiv-MultiPlatform',
	},
	urls: [
		'https://github.com/magic-cucumber/Pixiv-MultiPlatform/releases/download/v{version}/windows.zip',
		'https://github.com/magic-cucumber/Pixiv-MultiPlatform/releases/download/v{version}/windows.msi',
	],
});
