export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://openvpn.net/downloads/openvpn-connect-v3-windows.msi'],
		regex: /\/connect\/v3\/openvpn-connect-(?<full>(?<version>\d+\.\d+\.\d+)\.\d+)_signed\.msi$/i,
	},
	urls: [
		{
			url: 'https://packages.openvpn.net/connect/v3/openvpn-connect-{captures.full}_signed_x86.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://packages.openvpn.net/connect/v3/openvpn-connect-{captures.full}_signed.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://openvpn.net/connect-docs/windows-release-notes.html',
	},
});
