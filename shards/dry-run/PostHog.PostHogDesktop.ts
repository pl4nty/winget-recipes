export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PostHog',
		repo: 'posthog',
		method: 'api-list',
		tagRegex: /^desktop-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
