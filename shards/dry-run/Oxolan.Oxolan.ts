export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fastdesignindia-collab',
		repo: 'oxolan-releases',
	},
	urls: [
		'https://github.com/fastdesignindia-collab/oxolan-releases/releases/download/v{version}/Oxolan_{version}_x64-setup.exe',
	],
});
