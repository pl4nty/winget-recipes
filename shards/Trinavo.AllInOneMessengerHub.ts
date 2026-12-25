export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'doonfrs',
		repo: 'all-in-one-messenger-hub-releases',
	},
	urls: [
		'https://github.com/doonfrs/all-in-one-messenger-hub-releases/releases/download/{github.rawTag}/AllInOneMessengerHub-Setup-{version}.exe',
	],
});
