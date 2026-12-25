export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cloudtalk-phone-app-distribution.s3.amazonaws.com/latest.yml',
	},
});
