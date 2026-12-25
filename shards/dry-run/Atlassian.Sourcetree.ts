export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://product-downloads.atlassian.com/software/sourcetree/windows/ga/RELEASES',
		regex: /\sSourceTree-(\d+(?:\.\d+)+)-full\.nupkg\s/i,
	},
	urls: [
		'https://product-downloads.atlassian.com/software/sourcetree/windows/ga/SourceTreeSetup-{version}.exe',
		'https://product-downloads.atlassian.com/software/sourcetree/windows/ga/SourcetreeEnterpriseSetup_{version}.msi',
	],
});
