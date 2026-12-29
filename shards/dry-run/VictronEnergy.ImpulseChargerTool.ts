export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://professional.victronenergy.com/app/software-integrators-program',
		regex: /-scale=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.victronenergy.com/upload/software/Impulse%20Charger%20Tool%20Install.zip'],
});
