export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'usini',
		repo: 'bete',
		method: 'api-sort',
		tagRegex: /^bete-desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/usini/bete/releases/download/{github.rawTag}/Bete-Desktop-{version}-x64-setup.exe',
	],
});
