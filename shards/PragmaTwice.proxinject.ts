export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PragmaTwice',
		repo: 'proxinject',
		method: 'api-list',
		kind: 'prerelease',
		assetRegex: /^proxinjectSetup-v[\d.]+-pre-x64\.exe$/i,
	},
});
