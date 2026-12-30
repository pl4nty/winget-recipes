export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.carrier.com/commercial/en/us/software/hvac-system-design/software-downloads/',
		regex: /PLV Pro™<\/td>\s*<td>v(?<version>[\d.]+)<\/td>\s*<td><a href="(?<url>[^"]+\.EXE)"/i,
	},
	urls: ['{captures.url}'],
});
