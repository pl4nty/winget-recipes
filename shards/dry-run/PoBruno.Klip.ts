export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PoBruno',
		repo: 'klip',
	},
	urls: ['https://github.com/PoBruno/klip/releases/download/v{version}/Klip-Setup-{version}.exe'],
});
