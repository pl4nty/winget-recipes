function w1hkj(page: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: `https://www.w1hkj.org/files/${page}/`,
			regex: new RegExp(String.raw`${page}-(\d+(?:\.\d+)+)_setup\.exe`, 'i'),
		},
		urls: [`https://www.w1hkj.org/files/${page}/${page}-{version}_setup.exe`],
	});
}

function w1hkjSortVersions(path: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: `https://sourceforge.net/projects/fldigi/rss?path=/${path}`,
			regex: new RegExp(String.raw`\/${path}\/${path}-(\d+(?:\.\d+)+)_setup\.exe\/`, 'i'),
		},
		urls: [`https://www.w1hkj.org/files/${path}/${path}-{version}_setup.exe`],
	});
}

export default {
	'w1hkj.flamp': w1hkjSortVersions('flamp'),
	'w1hkj.fllog': w1hkj('fllog'),
	'w1hkj.flmsg': w1hkj('flmsg'),
	'w1hkj.flwkey': w1hkj('flwkey'),
	'w1hkj.flwrap': w1hkjSortVersions('flwrap'),
};
