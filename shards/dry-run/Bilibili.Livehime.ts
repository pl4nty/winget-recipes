export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.live.bilibili.com/xlive/app-blink/v1/liveVersionInfo/getHomePageLiveVersion?system_version=2',
		path: 'data.curr_version',
	},
	urls: ['data.download_url'],
});
