export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kbirger',
		repo: 'wintabber',
	},
	urls: [
		'https://github.com/kbirger/wintabber/releases/download/{github.rawTag}/WinTabber-{version}-win-x64.zip',
	],
});
