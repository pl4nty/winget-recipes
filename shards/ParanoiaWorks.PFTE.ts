export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://paranoiaworks.com/download/',
		regex: /ParanoiaFileTextEnc-(\d+(?:\.\d+)+)\.msi"/i,
	},
	urls: ['https://paranoiaworks.com/download/ParanoiaFileTextEnc-{version}.msi'],
});
