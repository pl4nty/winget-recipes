export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://paranoiaworks.com/download/',
		regex: /href="paranoia-error-correction-(\d+(?:\.\d+)+)-windows\.zip"/i,
	},
	urls: ['https://paranoiaworks.com/download/paranoia-error-correction-{version}-windows.zip'],
});
