export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WeebLabs',
		repo: 'DSPi-Console-Windows',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/WeebLabs/DSPi-Console-Windows/releases/download/v{version}/DSPi.Console.v{version}.zip',
	],
});
