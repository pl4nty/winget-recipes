export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SerZhyAle',
		repo: 'FileDO',
	},
	urls: [
		'https://github.com/SerZhyAle/FileDO/releases/download/v{version}/FileDO-{version}-windows-x64.zip',
	],
});
