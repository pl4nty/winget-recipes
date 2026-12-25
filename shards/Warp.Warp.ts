export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.warp.dev/channel_versions.json',
		path: 'stable.version',
	},
	version: 'vv{version}',
	urls: [
		{
			url: 'https://app.warp.dev/download/windows?version=v{version}&arch=x86_64',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://app.warp.dev/download/windows?version=v{version}&arch=arm64',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
