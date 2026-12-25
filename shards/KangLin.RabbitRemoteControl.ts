export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KangLin',
		repo: 'RabbitRemoteControl',
		method: 'api-latest',
		assetRegex: /^RabbitRemoteControl_v\d+(?:\.\d+)+_win(?:64|32)_.*_Setup\.exe$/i,
	},
});
