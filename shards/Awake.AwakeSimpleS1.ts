export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Awake-Platforms',
		repo: 'awss1',
		method: 'api-sort',
		tagRegex: /^AWSS1-/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Awake-Platforms/awss1/releases/download/{github.rawTag}/AwakeSimpleS1_Setup.exe',
	],
});
