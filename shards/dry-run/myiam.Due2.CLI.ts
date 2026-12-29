export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myiam-io',
		repo: 'homebrew-tap',
		method: 'api-list',
		tagRegex: /^due2-cli-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
