export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SerZhyAle',
		repo: 'doc-html-translate',
	},
	urls: [
		'https://github.com/SerZhyAle/doc-html-translate/releases/download/v{version}/doc-html-translate-{version}-windows-x64.zip',
	],
});
