export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.larksuite.com/api/rooms/downloads',
		path: 'data.version.room.macOS.version',
	},
	urls: ['data.version.room.windows.download_link'],
});
