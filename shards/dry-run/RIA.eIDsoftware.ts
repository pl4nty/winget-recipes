export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://id.eesti.ee/config.json',
		path: 'WIN-LATEST',
	},
	urls: ['https://installer.id.ee/media/win/Open-EID-{version}.exe'],
});
