function deskSoft(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.desksoft.com/${page}_Version.htm`,
			regex: /<p class=HF>Version (\d+(?:\.\d+)+)</i,
		},
		urls: [`https://www.desksoft.com/Download/${file}.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.desksoft.com/${page}_Version.htm`,
		},
	});
}

export default {
	'DeskSoft.DesktopPlant': deskSoft('DesktopPlant', 'DPSetup'),
	'DeskSoft.EarthView': deskSoft('EarthView', 'EVSetup'),
	'DeskSoft.HardCopyPro': deskSoft('HardCopyPro', 'HCSetup'),
};
