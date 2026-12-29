export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://services.smartbear.team/api/replacer/',
		regex: /latest-readyapi-version-title-build\}\}",\s*"Replace":\s*"([\d.]+)"/i,
	},
	urls: ['https://dl.eviware.com/ready-api/{version}/LoadUIAgent-x64-{version}.exe'],
});
