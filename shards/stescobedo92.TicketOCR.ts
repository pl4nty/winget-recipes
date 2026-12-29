export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stescobedo92',
		repo: 'TicketOCR',
	},
	urls: [
		'https://github.com/stescobedo92/TicketOCR/releases/download/v{version}/TicketOCR-v{version}-win64.zip',
	],
});
