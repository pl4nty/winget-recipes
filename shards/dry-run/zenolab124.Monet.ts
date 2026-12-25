export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zenolab124',
		repo: 'monet',
	},
	urls: [
		'https://github.com/zenolab124/monet/releases/download/v{version}/Monet_{version}_x64-setup.exe',
	],
});
