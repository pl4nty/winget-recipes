export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://music-desktop-application.s3.yandex.net/stable/latest.yml',
	},
});
