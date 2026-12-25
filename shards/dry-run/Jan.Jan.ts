export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janhq',
		repo: 'jan',
	},
	urls: ['https://github.com/janhq/jan/releases/download/v{version}/Jan_{version}_x64-setup.exe'],
});
