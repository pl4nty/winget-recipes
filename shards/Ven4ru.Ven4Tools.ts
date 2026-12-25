export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ven4ru',
		repo: 'Ven4Tools',
		method: 'api-sort',
		tagRegex: /^launcher-v/,
	},
	urls: [
		'https://github.com/Ven4ru/Ven4Tools/releases/download/{github.rawTag}/Ven4Tools.Setup-{version}.exe',
	],
});
