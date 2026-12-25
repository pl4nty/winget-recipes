export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://chatfile.onnet21.com/msngv3/latest.yml',
	},
	urls: [
		{
			url: 'https://chatfile.onnet21.com/msngv3/U+Works%20Messenger%20Setup%20{version}-x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://chatfile.onnet21.com/msngv3/x86/U+Works%20Messenger%20Setup%20{version}-x86.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
