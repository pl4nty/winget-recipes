export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Elicohen1000',
		repo: 'voio-releases',
	},
	urls: [
		'https://github.com/Elicohen1000/voio-releases/releases/download/v{version}/Voio_{version}_x64-setup.exe',
	],
});
