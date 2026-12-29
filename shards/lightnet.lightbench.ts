export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lightbench.ch/windows-benchmark',
		regex: /reVersion":"(\d+\.\d+\.\d+-beta)/i,
	},
	urls: [
		'https://lightbench.ch/dl/windows-amd64?v={version}&via=winget',
		'https://lightbench.ch/dl/windows-arm64?v={version}&via=winget',
	],
});
