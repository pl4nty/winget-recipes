export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pine64',
		repo: 'blisp',
	},
	urls: [
		'https://github.com/pine64/blisp/releases/download/{github.rawTag}/blisp-windows-x86_64.zip',
	],
});
