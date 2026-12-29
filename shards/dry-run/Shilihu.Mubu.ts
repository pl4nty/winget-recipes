export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api2.mubu.com/v3/api/desktop_client/latest_version',
		path: 'data.windows',
	},
	urls: [
		'https://assets.mubu.com/client/{version}/win/Mubu-{version}-ia32.exe',
		'https://assets.mubu.com/client/{version}/win/Mubu-{version}-x64.exe',
	],
});
