export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kawayiYokami',
		repo: 'P-ai',
	},
	urls: [
		'https://github.com/kawayiYokami/P-ai/releases/download/v{version}/P-ai_{version}_x64-setup.exe',
	],
});
