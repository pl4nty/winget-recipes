function reflector(regex: RegExp, folder: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.airsquirrels.com/reflector/download',
			regex,
		},
		version: '{version}.0',
		urls: [
			`https://download.airsquirrels.com/${folder}/Windows/${file}{version}-32.msi`,
			`https://download.airsquirrels.com/${folder}/Windows/${file}{version}-64.msi`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.airsquirrels.com/reflector/release-notes/windows',
		},
	});
}

export default {
	'Squirrels.Reflector.3': reflector(
		/download\.airsquirrels\.com\/Reflector3\/Windows\/Reflector(\d+\.\d+\.\d+)-64\.msi/i,
		'Reflector3',
		'Reflector',
	),
	'Squirrels.Reflector.Teacher': reflector(
		/download\.airsquirrels\.com\/ReflectorTeacher\/Windows\/ReflectorTeacher(\d+\.\d+\.\d+)-64\.msi/i,
		'ReflectorTeacher',
		'ReflectorTeacher',
	),
};
