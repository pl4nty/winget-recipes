export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://mupen64.emulation64.com/down.htm',
		regex: /files\/(?<dir>[\d.]+)\/mupen64 (?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	version: '{captures.version}.0',
	urls: ['http://mupen64.emulation64.com/files/{captures.dir}/mupen64%20{captures.version}.exe'],
});
