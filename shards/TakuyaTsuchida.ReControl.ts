export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'takuyatsuchida',
		repo: 'ReControl',
	},
	urls: [
		'https://github.com/takuyatsuchida/ReControl/releases/download/v{version}/ReControl-{version}-x64.msi',
	],
});
