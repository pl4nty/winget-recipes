export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://curl.se/windows/',
		regex: /<b>Build<\/b>:\s+(?<version>\d+\.\d+\.\d+)_(?<build>\d+)\s*<br\s*\/?>/i,
	},
	version: '{version}.{captures.build}',
	urls: [
		'https://curl.se/windows/dl-{version}_{captures.build}/curl-{version}_{captures.build}-win64-mingw.zip',
		'https://curl.se/windows/dl-{version}_{captures.build}/curl-{version}_{captures.build}-win64a-mingw.zip',
	],
});
