export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xanderfrangos',
		repo: 'crushee',
	},
	urls: [
		'https://github.com/xanderfrangos/crushee/releases/download/{github.rawTag}/Crushee-v{version}-win-setup.exe',
	],
});
