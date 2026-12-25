export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mrmjstc',
		repo: 'eve-maj-preview',
	},
	urls: [
		'https://github.com/mrmjstc/eve-maj-preview/releases/download/v{version}/eve-maj-preview-v{version}-setup.exe',
	],
});
