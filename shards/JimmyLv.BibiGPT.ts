export default defineShard({
	strategy: 'tauri',
	tauri: {
		url: 'https://bibigpt-apps.oss-cn-beijing.aliyuncs.com/desktop-releases/latest.json',
	},
	urls: [
		'https://bibigpt-apps.oss-cn-beijing.aliyuncs.com/desktop-releases/BibiGPT-{version}-windows-x86_64.exe',
	],
	releaseNotes: {
		source: 'json',
		sourceUrl: 'https://bibigpt-apps.oss-cn-beijing.aliyuncs.com/desktop-releases/latest.json',
		path: 'notes',
		nestedSource: 'markdown',
		releaseNotesUrl: 'https://bibigpt.co/en/updates',
		cleanup: false,
	},
});
