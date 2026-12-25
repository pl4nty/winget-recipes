export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cliqconnect.assaabloy.com/updates.xml',
		regex:
			/fileName=\"CLIQ_Connect_windows-x64_[\d_]+\.exe\"[^>]*\snewVersion=\"(\d+(?:\.\d+)+)\"/i,
	},
	urls: ['https://cliqconnect.assaabloy.com/CLIQ_Connect_windows-x64_{version|.|_}.exe'],
});
