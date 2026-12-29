export default defineShard({
	strategy: 'github-release',
	version: ({ version }) => `v${version}`,
	github: {
		owner: 'prayag17',
		repo: 'Blink',
		method: 'api-list',
		kind: 'prerelease',
		assetRegex: /^Blink_\d+(?:[._]\d+)*-alpha\.\d+(?:[._]\d+)*_x64-setup\.exe$/i,
	},
});
