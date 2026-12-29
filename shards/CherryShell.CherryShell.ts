export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'suchit-prajapati',
		repo: 'CherryShell',
	},
	urls: [
		'https://github.com/suchit-prajapati/CherryShell/releases/download/v{version}/CherryShell-Setup.exe',
	],
});
