export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lnxwizard',
		repo: 'SkyNotepad',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msixbundle$/i,
	},
});
