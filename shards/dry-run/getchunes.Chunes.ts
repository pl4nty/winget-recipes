export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getchunes',
		repo: 'chunes',
	},
	urls: [
		'https://github.com/getchunes/chunes/releases/download/v{version}/Chunes-{version}-x64.msi',
	],
});
