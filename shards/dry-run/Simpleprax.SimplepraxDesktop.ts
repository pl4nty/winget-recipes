export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://simpleprax-resources.s3.eu-central-1.amazonaws.com/v2/latest.yml',
	},
});
