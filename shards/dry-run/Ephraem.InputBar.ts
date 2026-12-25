export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlessEphraem',
		repo: 'InputBar',
	},
	urls: [
		'https://github.com/BlessEphraem/InputBar/releases/download/{version}/InputBar_v{version}_Setup.exe',
	],
});
