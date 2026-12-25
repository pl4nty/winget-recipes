export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techambient',
		repo: 'F-dows',
	},
	urls: [
		{
			url: 'https://github.com/techambient/F-dows/releases/download/v{version}/f-dows_v{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
