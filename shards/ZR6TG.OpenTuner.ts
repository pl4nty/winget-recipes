export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.zr6tg.co.za/open-tuner/',
		regex:
			/href="https:\/\/www\.zr6tg\.co\.za\/files\/open_tuner_(?<version>\d+\.[0-9A-Z]+)_(?<date>\d{8})\.zip"/i,
	},
	urls: ['https://www.zr6tg.co.za/files/open_tuner_{version}_{captures.date}.zip'],
});
