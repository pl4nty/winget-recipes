export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://scand.com/services/custom-software-development-services/',
		regex: /<li>OAuth\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://s3.us-east-1.amazonaws.com/assets.scand.com/WinGPG/WinGPG-{version}-setup.exe'],
});
