export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thegrideon.com/access-forensics.html',
		regex: /accessforensics\.exe[\s\S]*?<span itemprop="version">(?<version>\d+\.\d+\.\d+)/i,
	},
	version: '{version}.0',
	urls: ['https://www.thegrideon.com/download/accessforensics.exe'],
});
