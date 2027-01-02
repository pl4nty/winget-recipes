export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rem0o',
		repo: 'FanControl.Releases',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^V(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:FanControl_\d+(?:[._]\d+)*_net_10_0_Installer\.exe|FanControl_\d+(?:[._]\d+)*_net_10_0\.zip)$/i,
		perPage: 100,
	},
});
