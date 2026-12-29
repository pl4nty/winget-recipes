export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://infobox.cubejoy.com/data.ashx?JsonData=%7B%22Code%22:%2210030%22%7D',
		path: 'result.version',
	},
	urls: ['https://download.cubejoy.com/app/{version}/CubeSetup_v{version}.exe'],
});
