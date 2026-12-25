export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenCPN',
		repo: 'OpenCPN',
		method: 'api-list',
		tagRegex: /^Release_/,
		assetRegex: /^opencpn_.*_setup\.exe$/i,
	},
});
