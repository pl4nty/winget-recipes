export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Citadel5-JP',
		repo: 'GS-Base',
	},
	urls: [
		'https://github.com/Citadel5-JP/GS-Base/releases/download/{github.rawTag}/gsbase{version}_x64.exe',
	],
});
