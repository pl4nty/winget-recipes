export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sakana-yuyu',
		repo: 'deepseek-harness-desktop',
		method: 'api-list',
		kind: 'prerelease',
		assetRegex: /^deepseek-harness-\d+(?:[._]\d+)*-rc\.\d+(?:[._]\d+)*-\d+(?:[._]\d+)*-windows-x64-setup\.exe$/i,
	},
});
