export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mnardit',
		repo: 'beetroot-releases',
	},
	urls: [
		'https://github.com/mnardit/beetroot-releases/releases/download/v{version}/Beetroot_{version}_x64-setup.exe',
	],
});
