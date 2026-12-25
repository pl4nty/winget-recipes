export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'parezj',
		repo: 'NTP-Client',
	},
	urls: [
		'https://github.com/parezj/NTP-Client/releases/download/{github.rawTag}/ntp_client_console.exe',
	],
});
