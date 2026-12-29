export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.noderr.xyz/windows/latest/version.json',
		path: 'version',
	},
	urls: ['https://downloads.noderr.xyz/windows/{version}/noderr-windows-micronode-setup.exe'],
});
