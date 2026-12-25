export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.csclub.uwaterloo.ca:11068/mymc/',
		regex: /mymc-alpha-(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['http://www.csclub.uwaterloo.ca:11068/mymc/mymc-alpha-{version}.zip'],
});
