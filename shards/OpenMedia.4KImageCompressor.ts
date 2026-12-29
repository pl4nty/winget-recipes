export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.4kdownload.com/downloads/34',
		regex: /4kimagecompressor_(\d+(?:[._]\d+)+)_x64_offline\.exe/i,
	},
	urls: ['https://dl.4kdownload.com/app/4kimagecompressor_{version}_x64_offline.exe?source=winget'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
