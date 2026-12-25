export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ystyle',
		repo: 'kaf-wifi',
	},
	urls: [
		'https://github.com/ystyle/kaf-wifi/releases/download/v{version}/kaf-wifi_v{version}_windows_386.zip',
		'https://github.com/ystyle/kaf-wifi/releases/download/v{version}/kaf-wifi_v{version}_windows_amd64.zip',
	],
});
