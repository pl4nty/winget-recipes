export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://platform.nexon.com/NexonPlug/Install/version.json',
		path: 'plug_latest_version',
	},
	urls: ['https://platform.nexon.com/NexonPlug/Install/LocalInstaller/NexonPlug.exe'],
	replace: true,
});
