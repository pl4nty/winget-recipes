export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Unboom',
		repo: 'windows',
	},
	urls: [
		'https://github.com/Unboom/windows/releases/download/v{version}/UnboomSetup-x64.exe',
		'https://github.com/Unboom/windows/releases/download/v{version}/UnboomSetup-arm64.exe',
	],
});
