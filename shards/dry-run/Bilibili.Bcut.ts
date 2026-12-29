export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://member.bilibili.com/x/bcut/pc/upgrade?version=0',
		path: 'data.version',
	},
	urls: [
		{
			url: 'data.package_download_url',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
