export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tnunamak',
		repo: 'clawmeter',
	},
	urls: ['https://github.com/tnunamak/clawmeter/releases/download/v{version}/ClawmeterSetup.exe'],
});
