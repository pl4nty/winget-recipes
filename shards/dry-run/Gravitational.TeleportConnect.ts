export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://goteleport.com/download/',
		regex: /Teleport%20Connect%20Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://cdn.teleport.dev/Teleport%20Connect%20Setup-{version}.exe'],
});
