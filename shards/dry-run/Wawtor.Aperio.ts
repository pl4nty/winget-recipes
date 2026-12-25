export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wawtor',
		repo: 'aperio',
	},
	urls: [
		'https://github.com/wawtor/aperio/releases/download/v{version}/Aperio-v{version}-Setup.exe',
	],
});
