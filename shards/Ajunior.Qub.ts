export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ajunior',
		repo: 'qub',
	},
	urls: [
		'https://github.com/ajunior/qub/releases/download/{github.rawTag}/qub-{version}-setup.exe',
	],
});
