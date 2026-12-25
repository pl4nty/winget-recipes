export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.slsknet.org/news/node/1',
		regex:
			/https:\/\/f004\.backblazeb2\.com\/file\/SoulseekQt\/SoulseekQt-(?<version>\d+-\d+-\d+)-64bit\.exe/i,
	},
	urls: ['https://f004.backblazeb2.com/file/SoulseekQt/SoulseekQt-{version}-64bit.exe'],
	version: '{version|-|.}',
});
