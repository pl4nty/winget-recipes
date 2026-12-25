export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'symbolicsoft',
		repo: 'verifpal',
	},
	urls: [
		'https://github.com/symbolicsoft/verifpal/releases/download/v{version}/verifpal_{version}_windows_amd64.zip',
	],
});
