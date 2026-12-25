export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gkinsman',
		repo: 'Grove',
	},
	urls: [
		'https://github.com/gkinsman/Grove/releases/download/{github.rawTag}/Grove-{version}-win-x64-setup.exe',
	],
});
