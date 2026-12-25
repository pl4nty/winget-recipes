export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://shogigui.siganus.com/',
		regex: /shogigui\/ShogiGUIv(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://shogigui.siganus.com/shogigui/ShogiGUIv{version}.exe'],
});
