export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jvonscheidt',
		repo: 'ibkr-etaxstatement',
	},
	urls: [
		'https://github.com/jvonscheidt/ibkr-etaxstatement/releases/download/v{version}/ibkr-etaxstatement.exe',
	],
});
