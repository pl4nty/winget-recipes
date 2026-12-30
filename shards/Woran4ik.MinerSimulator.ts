export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => github.rawTag.replace(/^beta(?=\d)/, 'beta '),
	github: {
		owner: 'Woran4ik',
		repo: 'Miner-Simulator',
		method: 'api-latest',
		assetRegex: /^MinerSimulator_Setup_v\d+_Beta\.exe$/i,
	},
});
