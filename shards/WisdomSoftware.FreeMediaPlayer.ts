export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wisdom-soft.com/downloads/downloadfiles.htm',
		regex: /Version:?\s*(\d+(?:\.\d+)+)(?:(?!Version)[\s\S])*?href="setupfreemediaplayer\.exe"/i,
	},
	urls: ['https://www.wisdom-soft.com/downloads/setupfreemediaplayer.exe'],
});
