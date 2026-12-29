export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shriramsingh',
		repo: 'prompttest-studio-site',
	},
	urls: [
		'https://github.com/shriramsingh/prompttest-studio-site/releases/download/v{version}/PromptTest.Studio_{version}_x64-setup.exe',
	],
});
