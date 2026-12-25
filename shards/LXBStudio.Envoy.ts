export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LXBStudioLLC',
		repo: 'envoy',
	},
	urls: [
		{
			url: 'https://github.com/LXBStudioLLC/envoy/releases/download/{github.rawTag}/Envoy-v{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
