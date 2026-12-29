export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://e.seewo.com/download/fromSeewoEdu?code=EasiClassPC',
		path: 'data.softVersion',
	},
	urls: ['data.downloadUrl'],
});
