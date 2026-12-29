export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.sli.do/eu1/v0.5/switcher/packages/powerpoint-win/latest',
		path: 'version',
	},
	urls: ['publicUrl'],
});
