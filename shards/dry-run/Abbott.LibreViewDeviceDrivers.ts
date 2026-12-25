export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.libreview.io/config',
		method: 'post',
		body: {
			country: 'US',
		},
		path: 'data.lddManifest.windows.version',
	},
	urls: ['https://www.libreview.com{data.data.lddManifest.windows.urls.update}'],
});
