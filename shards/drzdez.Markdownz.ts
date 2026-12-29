export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drzdez',
		repo: 'markdownz',
	},
	urls: [
		'https://github.com/drzdez/markdownz/releases/download/v{version}/Markdownz_{version}_x64_en-US.msi',
	],
});
