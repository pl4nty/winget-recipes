function installBuilder(file: string) {
	return defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://installbuilder.com/changelog',
			regex: /<h4>Version (\d+\.\d+\.\d+)/i,
		},
		urls: [
			`https://releases.installbuilder.com/installbuilder/installbuilder${file}-{version}-windows-installer.exe`,
			`https://releases.installbuilder.com/installbuilder/installbuilder${file}-{version}-windows-x64-installer.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://installbuilder.com/changelog',
		},
	});
}

export default {
	'BackstaffSoftware.InstallBuilder': installBuilder(''),
	'BackstaffSoftware.InstallBuilder.Enterprise': installBuilder('-enterprise'),
	'BackstaffSoftware.InstallBuilder.Professional': installBuilder('-professional'),
	'BackstaffSoftware.InstallBuilder.Qt': installBuilder('-qt'),
	'BackstaffSoftware.InstallBuilder.Qt.Enterprise': installBuilder('-qt-enterprise'),
	'BackstaffSoftware.InstallBuilder.Qt.Professional': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://installbuilder.com/changelog.html',
			regex: /<h4>Version (\d+(?:\.\d+)+) /i,
		},
		urls: [
			'https://releases.installbuilder.com/installbuilder/installbuilder-qt-professional-{version}-windows-installer.exe',
			'https://releases.installbuilder.com/installbuilder/installbuilder-qt-professional-{version}-windows-x64-installer.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://installbuilder.com/changelog.html',
		},
	}),
};
