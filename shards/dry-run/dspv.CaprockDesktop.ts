export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dspv',
		repo: 'caprock',
	},
	urls: [
		'https://github.com/dspv/caprock/releases/download/v{version}/Caprock_{version}_x64-setup.exe',
	],
});
