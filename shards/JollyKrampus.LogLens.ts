export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JollyKrampus',
		repo: 'loglens',
	},
	urls: [
		'https://github.com/JollyKrampus/loglens/releases/download/v{version}/LogLens.exe',
	],
});
