export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://chat-app.s3.yandex.net/chats/latest.yml',
	},
});
