export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lucanepa',
		repo: 'openvolley',
		method: 'api-sort',
		tagRegex: /^beach-desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Lucanepa/openvolley/releases/download/{github.rawTag}/OpenBeach_{version}_x64-setup.exe',
	],
});
