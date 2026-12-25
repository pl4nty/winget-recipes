export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mullvad',
		repo: 'mullvadvpn-app',
		method: 'api-list',
		tagRegex: /^(?=\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/mullvad/mullvadvpn-app/releases/download/{version}/MullvadVPN-{version}_x64.exe',
		'https://github.com/mullvad/mullvadvpn-app/releases/download/{version}/MullvadVPN-{version}_arm64.exe',
	],
});
