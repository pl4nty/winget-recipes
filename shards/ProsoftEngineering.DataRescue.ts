export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.prosofteng.com/download-data-rescue-6-windows',
		regex:
			/downloads\.prosofteng\.com\/dr\/Data_Rescue_(\d+\.\d+\.\d+)(?<suffix>[A-Za-z0-9]*)\.exe/i,
	},
	urls: [
		{
			url: 'https://downloads.prosofteng.com/dr/Data_Rescue_{version}{captures.suffix}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
