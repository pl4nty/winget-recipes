export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siakhooi',
		repo: 'fibo-planner',
	},
	urls: [
		'https://github.com/siakhooi/fibo-planner/releases/download/v{version}/fibo-planner_{version}_Windows_x86_64.zip',
		'https://github.com/siakhooi/fibo-planner/releases/download/v{version}/fibo-planner_{version}_Windows_arm64.zip',
	],
});
