export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://install.medal.tv/'],
		regex: /Medal-production-(\d+(?:\.\d+)+)-Web-Setup\.exe$/i,
	},
});
