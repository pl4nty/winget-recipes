export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.alignmix.com/pro-download/',
		regex: /AlignMix-(\d+)\.msi/i,
	},
	urls: [
		{
			url: 'https://cozmixdownloads.s3.us-east-1.amazonaws.com/alignmix/download/AlignMix-{version}.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
