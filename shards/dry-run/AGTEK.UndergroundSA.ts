export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://agtek.com/services-support/product-downloads/',
		regex:
			/<td class="td-filename">UndergroundSA[\d.]*(?:x|×|&#215;)64\.exe\s*<\/td>\s*<td class="td-version">(?<version>\d+(?:\.\d+)+)<\/td>(?:(?!<\/tr>)[\s\S])*?href="https:\/\/agtek\.s3\.amazonaws\.com\/Agtek\/(?<key>[A-Za-z0-9]+)"/i,
	},
	urls: [
		{
			url: 'https://agtek.s3.amazonaws.com/Agtek/{captures.key}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
