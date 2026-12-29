export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://www.bazhuayu.com/latest.yml',
	},
	urls: ['https://download.bazhuayu.com/win-x64/Octopus%20Setup%20{version}.exe'],
});
