export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nvluan3',
		repo: 'GetHardwareInfo',
		method: 'api-latest',
		assetRegex: /^GetHardwareInfo\.exe$/,
	},
});
