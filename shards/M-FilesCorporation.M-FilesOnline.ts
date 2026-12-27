export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://empower.m-files.com/webruntime/api/apex/execute?language=en-US&asGuest=true&htmlEncode=false',
		method: 'post',
		body: {
			namespace: '',
			classname: '@udd/01pQA0000034Ozh',
			method: 'getDownloadables',
			isContinuation: false,
			params: {},
			cacheable: false,
		},
		path: 'returnValue.buildNumber',
	},
	urls: ['returnValue.downloadableConfigurations.0.languageVersions.0.downloadUrl'],
});
