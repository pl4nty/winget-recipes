export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chinthanasathyajithcs',
		repo: 'qpaste',
	},
	urls: [
		'https://github.com/chinthanasathyajithcs/qpaste/releases/download/v{version}/QPaste_Setup_v{version}.exe',
	],
});
