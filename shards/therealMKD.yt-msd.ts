export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'therealMKD',
		repo: 'yt-msd',
		method: 'api-sort',
		tagRegex: /^RELEASE-/,
		perPage: 100,
	},
	urls: [
		'https://github.com/therealMKD/yt-msd/releases/download/{github.rawTag}/yt-msd-setup.exe',
	],
});
