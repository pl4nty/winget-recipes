export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wiiznokes',
		repo: 'fan-control',
		method: 'api-latest',
		assetRegex: /^fan-control_.*_x64-setup\.exe$/i,
	},
});
