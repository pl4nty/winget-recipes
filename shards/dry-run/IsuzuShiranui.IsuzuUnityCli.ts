export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'isuzu-shiranui',
		repo: 'UnityMCP',
	},
	urls: [
		'https://github.com/isuzu-shiranui/UnityMCP/releases/download/{github.rawTag}/isuzu-unity-cli-win-x64.exe',
	],
});
