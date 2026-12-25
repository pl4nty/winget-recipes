export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'megamega39',
		repo: 'karikari',
	},
	urls: [
		'https://github.com/megamega39/karikari/releases/download/v{version}/karikari-{version}-setup.exe',
	],
});
