export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'draconequus93',
		repo: 'PromptlyHash',
	},
	urls: [
		'https://github.com/draconequus93/PromptlyHash/releases/download/{github.rawTag}/PromptlyHash-Setup.msi',
	],
});
