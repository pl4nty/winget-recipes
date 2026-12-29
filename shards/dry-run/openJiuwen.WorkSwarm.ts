export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://openjiuwen.com/api/downloads/versions?skip=0&limit=100',
		regex: /v(\d+(?:\.\d+)+)\/WorkSwarm-\d+(?:\.\d+)+-windows\.exe/i,
	},
	urls: [
		'https://gitcode.com/openJiuwen/jiuwenswarm/releases/download/v{version}/WorkSwarm-{version}-windows.exe',
	],
});
