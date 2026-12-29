export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wcksnrdn',
		repo: 'flipfile',
	},
	urls: [
		'https://github.com/wcksnrdn/flipfile/releases/download/v{version}/flipfile_{version}_x64-setup.exe',
	],
});
