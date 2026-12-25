export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Odonno',
		repo: 'jj-commit',
	},
	urls: ['https://github.com/Odonno/jj-commit/releases/download/v{version}/jjc-windows-x86_64.zip'],
});
