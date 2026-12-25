export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qarmin',
		repo: 'czkawka',
	},
	urls: ['https://github.com/qarmin/czkawka/releases/download/{version}/windows_czkawka_cli.exe'],
});
