export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://roamdeck.app/download/latest.json',
		path: 'version',
	},
	urls: ['https://roamdeck.app/download/RoamDeckSetup-{version}.exe'],
});
