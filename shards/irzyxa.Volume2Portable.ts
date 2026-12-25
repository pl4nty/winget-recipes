export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'irzyxa',
		repo: 'Volume2',
	},
	urls: [
		'https://github.com/irzyxa/Volume2/releases/download/{github.rawTag}/Volume2_{version|.|_}_x64.zip',
	],
});
