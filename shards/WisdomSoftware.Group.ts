function wisdomSoftware(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://www.wisdom-soft.com/downloads/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://www.wisdom-soft.com/downloads/${file}.exe`,
			header: 'last-modified',
		},
		replace: true,
	});
}

export default {
	'WisdomSoftware.AutoScreenRecorder': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.wisdom-soft.com/downloads/downloadfiles.htm',
			regex:
				/Version:?\s*(\d+(?:\.\d+)+)(?:(?!Version)[\s\S])*?href="setupautoscreenrecorder\.exe"/i,
		},
		urls: ['https://www.wisdom-soft.com/downloads/setupautoscreenrecorder.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://www.wisdom-soft.com/info/version_history.htm',
		},
	}),
	'WisdomSoftware.FreeMediaPlayer': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.wisdom-soft.com/downloads/downloadfiles.htm',
			regex: /Version:?\s*(\d+(?:\.\d+)+)(?:(?!Version)[\s\S])*?href="setupfreemediaplayer\.exe"/i,
		},
		urls: ['https://www.wisdom-soft.com/downloads/setupfreemediaplayer.exe'],
	}),
	'WisdomSoftware.MotionStudio': wisdomSoftware('setupmotionstudio'),
	'WisdomSoftware.ScreenHunter': wisdomSoftware('setupscreenhunter'),
};
