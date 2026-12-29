export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.feishu.cn/api/rooms/downloads',
		path: 'data.version.room.macOS.version',
	},
	urls: ['data.version.room.windows.download_link'],
});
