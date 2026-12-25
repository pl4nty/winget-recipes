export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'streamingdv',
		repo: 'PSPlay-Application-Hosting',
		tagRegex: /_v\d+\.\d+\.\d+$/,
	},
	urls: [
		'https://github.com/streamingdv/PSPlay-Application-Hosting/releases/download/{github.rawTag}/PXPlay_Windows_setup_v{version}.exe',
	],
});
