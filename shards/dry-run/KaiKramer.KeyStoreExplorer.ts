export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kaikramer',
		repo: 'keystore-explorer',
	},
	urls: [
		'https://github.com/kaikramer/keystore-explorer/releases/download/v{version}/kse-{version|.|}-setup.exe',
	],
});
