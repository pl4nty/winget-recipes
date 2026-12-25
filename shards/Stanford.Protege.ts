export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'protegeproject',
		repo: 'protege-distribution',
		tagRegex: /^protege-/,
	},
	urls: [
		'https://github.com/protegeproject/protege-distribution/releases/download/{github.rawTag}/Protege-{version}-win.zip',
	],
});
