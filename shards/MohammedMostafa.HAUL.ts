export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omrg15603-netizen',
		repo: 'haul-releases',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^(?:HAUL\.Setup_\d+(?:[._]\d+)*_x64\.exe|HAUL\.Setup_\d+(?:[._]\d+)*_x86\.exe)$/i,
		perPage: 100,
	},
});
