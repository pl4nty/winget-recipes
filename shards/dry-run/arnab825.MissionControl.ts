export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arnab825',
		repo: 'Mission-Control',
	},
	urls: [
		'https://github.com/arnab825/Mission-Control/releases/download/v{version}/MissionControl-Setup.exe',
	],
});
