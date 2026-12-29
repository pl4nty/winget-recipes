export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ajayvaineela',
		repo: 'innervoice-releases',
	},
	urls: [
		'https://github.com/ajayvaineela/innervoice-releases/releases/download/v{version}/inneRVoice-Setup-{version}.exe',
	],
});
