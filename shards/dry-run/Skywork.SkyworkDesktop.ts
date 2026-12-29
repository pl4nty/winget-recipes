export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://desktop-llm.skywork.ai/skycowork_llm/v1/version',
		path: 'data.latest_version',
	},
	urls: [
		'https://static-us-img.skywork.ai/desktop-package/skywork-desktop_{version}_x64-setup.exe',
	],
});
