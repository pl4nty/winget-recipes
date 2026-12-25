export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GaijinEntertainment',
		repo: 'daScript',
	},
	urls: [
		'https://github.com/GaijinEntertainment/daScript/releases/download/{github.rawTag}/daslang-bundle-windows-x86_64.zip',
	],
});
