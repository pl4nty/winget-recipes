export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'infinitered',
		repo: 'reactotron',
		method: 'api-list',
		tagRegex: /^reactotron-app@(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/infinitered/reactotron/releases/download/{github.rawTag}/Reactotron.{version}.msi',
		'https://github.com/infinitered/reactotron/releases/download/{github.rawTag}/Reactotron.Setup.{version}.exe',
	],
});
