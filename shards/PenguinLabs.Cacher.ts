export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://s3.amazonaws.com/download.cacher.io/latest.yml',
	},
});
