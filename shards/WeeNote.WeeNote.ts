export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'classbinu',
		repo: 'weenote-releases',
	},
	urls: [
		'https://github.com/classbinu/weenote-releases/releases/download/v{version}/weenote-{version}-setup.exe',
	],
});
