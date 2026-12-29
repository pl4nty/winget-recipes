function ntwind(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.ntwind.com/${page}.html`,
			regex: new RegExp(
				String.raw`\/download\/${name}_(?<version>\d+(?:\.\d+)+)-win-x64\.exe`,
				'i',
			),
		},
		urls: [`https://www.ntwind.com/files/${name}_{version}-win-x64.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.ntwind.com/${page}/what-is-new.html`,
		},
	});
}

function ntwindPageMatch(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.ntwind.com/software/${page}.html`,
			regex: new RegExp(String.raw`\/download\/${name}_(?<version>\d+(?:\.\d+)+)-setup\.exe`, 'i'),
		},
		urls: [`https://www.ntwind.com/files/${name}_{version}-setup.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.ntwind.com/software/${page}/what-is-new.html`,
		},
	});
}

export default {
	'ntwind.Clipaste': ntwind('cross-platform/clipaste', 'Clipaste'),
	'ntwind.ClipboardRemote': ntwind('remote/clipboard', 'ClipboardRemote'),
	'ntwind.GalleryRemote': ntwind('remote/gallery', 'GalleryRemote'),
	'ntwind.MediaRemote': ntwind('remote/media', 'MediaRemote'),
	'ntwind.PowerRemote': ntwind('remote/power', 'PowerRemote'),
	'ntwind.ScreenshotRemote': ntwind('remote/screenshot', 'ScreenshotRemote'),
	'ntwind.StickyPreviews': ntwindPageMatch('sticky-previews', 'StickyPreviews'),
	'ntwind.UploadRemote': ntwind('remote/upload', 'UploadRemote'),
	'ntwind.WinCam': ntwindPageMatch('wincam', 'WinCam'),
	'ntwind.WinSnap': ntwindPageMatch('winsnap', 'WinSnap'),
};
