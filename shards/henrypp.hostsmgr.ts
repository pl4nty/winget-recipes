export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'henrypp',
		repo: 'hostsmgr',
		tagRegex: /^v?\./,
	},
	urls: [
		'https://github.com/henrypp/hostsmgr/releases/download/{github.rawTag}/hostsmgr-{version}-bin.zip',
	],
});
