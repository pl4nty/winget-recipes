export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LlamachantTechnology',
		repo: 'LlamaTree',
	},
	urls: [
		'https://github.com/LlamachantTechnology/LlamaTree/releases/download/v{version}/LlamaTree-Setup-{version}.exe',
	],
});
