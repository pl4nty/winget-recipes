export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sleepfiles.com/OSCAR/',
		regex:
			/https:\/\/www\.sleepfiles\.com\/OSCAR\/(?<dir>[^/"]+)\/OSCAR-(?<version>\d+(?:\.\d+)+)-Win64\.exe/i,
	},
	urls: ['https://www.sleepfiles.com/OSCAR/{captures.dir}/OSCAR-{version}-Win64.exe'],
});
