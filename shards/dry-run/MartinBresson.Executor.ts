export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'executordk',
		repo: 'executor-community',
	},
	urls: [
		'https://github.com/executordk/executor-community/releases/download/v{version}/ExecutorSetup_v{version}.exe',
	],
});
