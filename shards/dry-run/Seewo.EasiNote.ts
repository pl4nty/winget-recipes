export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://easinote.seewo.com/com/softinfo?softCode=EasiNote5',
		path: 'data.0.softVersion',
	},
	urls: ['data.0.downloadUrl'],
});
