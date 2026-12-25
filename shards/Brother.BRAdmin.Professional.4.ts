export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.brother.com/g/b/downloadend.aspx?c=us&lang=en&prod=mfcj6935dw_us_eu&os=10068&dlid=dlf106405_000&flang=4&type3=10456',
		regex: /<br>\((\d+\.\d+\.\d{4})\)<\/em>/i,
	},
	urls: ['https://download.brother.com/welcome/dlf106405/Setup_BRAdminPro4_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://support.brother.com/g/b/downloadend.aspx?c=us&lang=en&prod=mfcj6935dw_us_eu&os=10068&dlid=dlf106405_000&flang=4&type3=10456#pane1:~:text=Update%20History',
	},
});
