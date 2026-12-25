export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Genivia',
		repo: 'ugrep',
	},
	urls: ['https://github.com/Genivia/ugrep/releases/download/v{version}/ugrep-windows-x64.zip'],
});
