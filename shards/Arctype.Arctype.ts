export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://arctype-downloads.s3-us-west-2.amazonaws.com/updates/latest.yml',
	},
});
