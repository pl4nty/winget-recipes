export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ramboxapp',
		repo: 'community-edition',
	},
	urls: [
		'https://github.com/ramboxapp/community-edition/releases/download/{github.rawTag}/Rambox-{version}-win-ia32.exe',
		'https://github.com/ramboxapp/community-edition/releases/download/{github.rawTag}/Rambox-{version}-win-x64.exe',
	],
});
