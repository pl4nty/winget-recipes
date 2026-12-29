export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rem0o',
		repo: 'FanControl.Releases',
		method: 'api-latest',
		assetRegex: /^(?:FanControl_\d+(?:[._]\d+)*_net_\d+(?:[._]\d+)*_Installer\.exe|FanControl_\d+(?:[._]\d+)*_net_\d+(?:[._]\d+)*\.zip)$/i,
	},
});
