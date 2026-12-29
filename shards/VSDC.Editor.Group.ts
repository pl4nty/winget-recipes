function editor(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://downloads.videosoftdev.com/video_tools/video_editor_${file}.exe`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.videosoftdev.com/news',
		},
		state: {
			source: 'response-header',
			url: `https://downloads.videosoftdev.com/video_tools/video_editor_${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'VSDC.Editor': editor('x64'),
	'VSDC.Editor.32-bit': editor('x32'),
};
