export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emqx',
		repo: 'MQTTX',
	},
	urls: [
		'https://github.com/emqx/MQTTX/releases/download/v{version}/MQTTX-Setup-{version}-ia32.exe',
		'https://github.com/emqx/MQTTX/releases/download/v{version}/MQTTX-Setup-{version}-x64.exe',
	],
});
