export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mountain-loop',
		repo: 'yaak',
	},
	urls: [
		'https://github.com/mountain-loop/yaak/releases/download/v{version}/Yaak_{version}_x64-setup.exe',
	],
});
