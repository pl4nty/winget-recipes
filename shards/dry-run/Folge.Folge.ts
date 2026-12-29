export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://folge.me/get-windows-release'],
		regex: /Folge-(\d+(?:\.\d+)+)/i,
	},
});
