export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dezoomify',
		repo: 'dezoomify-rs',
	},
	urls: [
		'https://github.com/dezoomify/dezoomify-rs/releases/download/{github.rawTag}/dezoomify-rs.exe',
	],
});
