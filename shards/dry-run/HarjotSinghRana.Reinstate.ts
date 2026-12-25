export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HarjjotSinghh',
		repo: 'reinstate',
	},
	urls: [
		'https://github.com/HarjjotSinghh/reinstate/releases/download/v{version}/reinstate_{version}_windows_amd64.zip',
	],
});
