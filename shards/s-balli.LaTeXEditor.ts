export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 's-balli',
		repo: 'latex-editor',
	},
	urls: [
		'https://github.com/s-balli/latex-editor/releases/download/v{version}/LaTeX_Editor_v{version}_Windows.exe',
	],
});
