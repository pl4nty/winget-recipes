export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mountainduck.io/changelog/',
		regex: /Mountain%20Duck-(\d+(?:\.\d+)+)\.msixbundle/i,
	},
	urls: ['https://dist.mountainduck.io/Mountain%20Duck-{version}.msixbundle'],
});
