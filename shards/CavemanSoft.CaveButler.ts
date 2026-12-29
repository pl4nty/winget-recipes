export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cavemansoft.com/CaveButler/',
		regex: /href=["']releases\/(\d+(?:\.\d+)+)\/CaveButler-\1-setup\.exe["']/i,
	},
	urls: ['https://cavemansoft.com/CaveButler/releases/{version}/CaveButler-{version}-setup.exe'],
});
