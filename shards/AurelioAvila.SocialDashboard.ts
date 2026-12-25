export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.pctweaker.app/redexa-social/latest.json',
		path: 'version',
	},
	urls: ['https://dl.pctweaker.app/redexa-social/v{version}/Redexa-Social-v{version}-win64.zip'],
});
