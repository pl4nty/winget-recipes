export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nomic-ai',
		repo: 'gpt4all',
	},
	urls: [
		'https://github.com/nomic-ai/gpt4all/releases/download/v{version}/gpt4all-installer-win64-v{version}.exe',
	],
});
