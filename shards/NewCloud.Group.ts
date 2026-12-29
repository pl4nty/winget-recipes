function newSS(name: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'http://www.newcloud.cn/downloads/',
			regex: new RegExp(String.raw`setup_newss_win_x64_${name}_v(\d+(?:\.\d+)+)\.exe`, 'i'),
		},
		urls: [`http://www.newcloud.cn/downloads/setup_newss_win_x64_${name}_v{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: 'http://www.newcloud.cn/Home/About',
		},
	});
}

export default {
	'NewCloud.NewSSStudent': newSS('student'),
	'NewCloud.NewSSTeacher': newSS('teacher'),
	'NewCloud.WakeOnLan': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'http://www.newcloud.cn/downloads/',
			regex: /newcloud_wakeonlan_ver(?<version>(?<major>\d+)\.(?<minor>\d)(?<patch>\d+))\.zip/i,
		},
		version: '{captures.major}.{captures.minor}.{captures.patch}',
		urls: ['http://www.newcloud.cn/downloads/newcloud_wakeonlan_ver{version}.zip'],
	}),
};
