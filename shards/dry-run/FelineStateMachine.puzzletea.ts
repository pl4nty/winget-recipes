export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FelineStateMachine',
		repo: 'puzzletea',
	},
	urls: [
		'https://github.com/FelineStateMachine/puzzletea/releases/download/v{version}/puzzletea_{version}_windows_amd64.zip',
	],
});
