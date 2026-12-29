export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zoho.com/cliq/desktop/windows.html',
		regex: /Cliq_(\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: [
		'https://downloads.zohocdn.com/chat-desktop/windows/Cliq_{version}_x32.exe',
		'https://downloads.zohocdn.com/chat-desktop/windows/Cliq_{version}_x64.exe',
		'https://downloads.zohocdn.com/chat-desktop/windows/Cliq-{version}-x32.msi',
		'https://downloads.zohocdn.com/chat-desktop/windows/Cliq-{version}-x64.msi',
	],
});
