export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vslavik',
		repo: 'diff-pdf',
	},
	urls: [
		'https://github.com/vslavik/diff-pdf/releases/download/v{version}/diff-pdf-win-{version}.zip',
	],
});
