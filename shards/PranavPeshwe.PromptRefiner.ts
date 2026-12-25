export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PranavPeshwe',
		repo: 'prompt-refiner',
	},
	urls: [
		'https://github.com/PranavPeshwe/prompt-refiner/releases/download/v{version}/PromptRefiner-win-x64.zip',
	],
});
