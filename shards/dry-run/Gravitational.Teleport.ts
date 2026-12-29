export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://goteleport.com/download/',
		regex: /teleport-v(\d+(?:\.\d+)+)-windows-amd64-bin\.zip/i,
	},
	urls: ['https://cdn.teleport.dev/teleport-v{version}-windows-amd64-bin.zip'],
});
