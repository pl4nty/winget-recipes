export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quitepicky',
		repo: 'considered',
	},
	urls: [
		'https://github.com/quitepicky/considered/releases/download/v{version}/considered_v{version}_windows_arm64.zip',
		'https://github.com/quitepicky/considered/releases/download/v{version}/considered_v{version}_windows_amd64.zip',
	],
});
