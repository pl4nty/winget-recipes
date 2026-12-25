export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nextai-translator',
		repo: 'nextai-translator',
	},
	urls: [
		'https://github.com/nextai-translator/nextai-translator/releases/download/v{version}/NextAI.Translator_{version}_x64-setup.exe',
	],
});
