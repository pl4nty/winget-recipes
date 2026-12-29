export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://aptakube.com/api/latest',
		path: 'version',
	},
	urls: ['https://releases.aptakube.com/Aptakube_{version}_x64_en-US.msi'],
});
