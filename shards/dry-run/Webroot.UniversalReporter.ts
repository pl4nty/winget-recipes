export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://answers.webroot.com/Webroot/ukp.aspx?vw=1&solutionid=4027',
		regex: /(?<link>https?:[^"'\s<>]*?Webroot\.Reporting\.Setup\.msi)/i,
	},
	urls: ['{captures.link}'],
});
