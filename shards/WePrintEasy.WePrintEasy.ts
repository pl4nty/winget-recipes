export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LeonMTN05',
		repo: 'WePrintEasy',
	},
	urls: [
		'https://github.com/LeonMTN05/WePrintEasy/releases/download/v{version}/WePrintEasy-Setup-{version}.exe',
	],
});
