export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cdn.crabnebula.app/asset/01M1N4DYP1B2H1WGXX0QS6XQKG?from=%7B%22orgSlug%22%3A%22heidi-scribe%22%2C%22appSlug%22%3A%22scribe%22%2C%22publicPlatform%22%3A%22nsis-x86_64%22%7D',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://cdn.crabnebula.app/asset/01M1N4AH2NQ4EXKSEH4B87FPG1?from=%7B%22orgSlug%22%3A%22heidi-scribe%22%2C%22appSlug%22%3A%22scribe%22%2C%22publicPlatform%22%3A%22wix-x86_64%22%7D',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cdn.crabnebula.app/asset/01M1N4DYP1B2H1WGXX0QS6XQKG?from=%7B%22orgSlug%22%3A%22heidi-scribe%22%2C%22appSlug%22%3A%22scribe%22%2C%22publicPlatform%22%3A%22nsis-x86_64%22%7D',
		header: 'etag',
	},
	replace: true,
});
