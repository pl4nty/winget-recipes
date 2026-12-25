export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jhspetersson',
		repo: 'fselect',
	},
	urls: [
		'https://github.com/jhspetersson/fselect/releases/download/{version}/fselect-x86_64-win.zip',
	],
});
