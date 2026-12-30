export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bazhuayu.com/download',
		regex: /Octopus%20Setup%20(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://client-resource.bazhuayu.com/client/win-x64/Octopus%20Setup%20{version}.exe'],
});
