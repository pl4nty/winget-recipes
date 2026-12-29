export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feliskio',
		repo: 'sleep-timer',
		method: 'api-latest',
		assetRegex: /^Sleep\.Timer\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
