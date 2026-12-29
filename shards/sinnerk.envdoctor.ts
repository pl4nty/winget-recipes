export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sinnerk',
		repo: 'envdoctor',
	},
	urls: [
		'https://github.com/sinnerk/envdoctor/releases/download/v{version}/envdoctor.exe',
	],
});
