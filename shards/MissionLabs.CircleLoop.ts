export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://desktop-circleloop-prd.s3.eu-west-2.amazonaws.com/latest.yml',
	},
});
