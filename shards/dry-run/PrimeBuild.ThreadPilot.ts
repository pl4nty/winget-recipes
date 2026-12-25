export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PrimeBuild-pc',
		repo: 'ThreadPilot',
	},
	urls: [
		'https://github.com/PrimeBuild-pc/ThreadPilot/releases/download/v{version}/ThreadPilot_v{version}_Setup.exe',
	],
});
