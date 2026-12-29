export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.wmvideo.com/client/api/updatecheck?digit=32&os=Windows%2010',
		path: 'CurrentVersionNumber',
	},
	urls: [
		'https://files.focusky.com.cn/wmvideo/download/wmvideo_{version}_x86_setup.exe',
		'https://files.focusky.com.cn/wmvideo/download/wmvideo_{version}_x64_setup.exe',
	],
});
